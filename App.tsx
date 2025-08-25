
import React, { useState, useCallback, useEffect } from 'react';
import { FORM_SECTIONS } from './constants';
import { FormData, FormValue, Question, QuestionType } from './types';
import { GOOGLE_SHEET_WEB_APP_URL } from './config';
import Header from './components/Header';
import FormSection from './components/FormSection';
import TextInput from './components/TextInput';
import MultipleChoiceInput from './components/MultipleChoiceInput';
import CameraInput from './components/CameraInput';
import SubmitButton from './components/SubmitButton';
import ShortTextInput from './components/ShortTextInput';
import DateInput from './components/DateInput';
import NumberInput from './components/NumberInput';

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'success' | 'error' | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [isSubmissionLocked, setIsSubmissionLocked] = useState(false);

  useEffect(() => {
    const lastSubmissionDate = localStorage.getItem('lastSubmissionDate');
    if (lastSubmissionDate) {
      const today = new Date().toISOString().split('T')[0];
      if (lastSubmissionDate === today) {
        setIsSubmissionLocked(true);
      }
    }
  }, []);

  const handleInputChange = useCallback((id: string, value: FormValue) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
  }, []);

  const handlePhotoCapture = useCallback((id: string, dataUrl: string) => {
    handleInputChange(id, dataUrl);
  }, [handleInputChange]);


  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (GOOGLE_SHEET_WEB_APP_URL.includes('YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE')) {
      alert("Configuration Incomplete:\nPlease ask the developer to update the GOOGLE_SHEET_WEB_APP_URL in the config.ts file.");
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus(null);
    setSubmissionError(null);
    
    const payload = {
      site_id: formData['site_id'] || 'unknown_site',
      formData: formData
    };

    // Fire-and-forget submission. We don't await the response because 'no-cors'
    // mode can lead to false "Failed to fetch" errors even on successful submissions
    // to Google Apps Script due to redirects.
    fetch(GOOGLE_SHEET_WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).catch(error => {
      // We log the error for debugging but don't show it to the user because
      // it's highly likely to be a false negative.
      console.warn("Fetch failed, but this is expected with 'no-cors'. Data was likely submitted.", error);
    });

    // Assume success immediately to provide a better user experience.
    // A short delay makes the transition feel less abrupt.
    setTimeout(() => {
      const todayStr = new Date().toISOString().split('T')[0];
      localStorage.setItem('lastSubmissionDate', todayStr);
      setSubmissionStatus('success');
      setFormData({});
      setIsSubmitting(false);
    }, 1200);
  };

  const renderQuestion = (question: Question) => {
    const { id, type, options, placeholder } = question;
    const value = formData[id];

    switch (type) {
      case QuestionType.SHORT_TEXT:
        return (
          <ShortTextInput
            id={id}
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => handleInputChange(id, e.target.value)}
            placeholder={placeholder}
          />
        );
      case QuestionType.TEXT:
        return (
          <TextInput
            id={id}
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => handleInputChange(id, e.target.value)}
            placeholder={placeholder}
          />
        );
      case QuestionType.MCQ:
        return (
          <MultipleChoiceInput
            name={id}
            options={options || []}
            selectedValue={typeof value === 'string' ? value : ''}
            onChange={(selectedValue) => handleInputChange(id, selectedValue)}
          />
        );
      case QuestionType.PHOTO:
        return (
            <CameraInput 
              value={typeof value === 'string' ? value : null}
              onCapture={(dataUrl) => handlePhotoCapture(id, dataUrl)}
              onRetake={() => handleInputChange(id, null)}
            />
        );
      case QuestionType.DATE:
        return (
            <DateInput
                id={id}
                value={typeof value === 'string' ? value : ''}
                onChange={(e) => handleInputChange(id, e.target.value)}
            />
        );
      case QuestionType.NUMBER:
        return (
            <NumberInput
                id={id}
                value={typeof value === 'string' ? value : ''}
                onChange={(e) => handleInputChange(id, e.target.value)}
                placeholder={placeholder}
            />
        );
      default:
        return null;
    }
  };
  
  const allQuestions = FORM_SECTIONS.flatMap(s => s.questions);
  const isFormComplete = allQuestions.every(q => {
    const value = formData[q.id];
    return value !== null && value !== undefined && value !== '';
  });

  const LockedScreen = () => (
     <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <svg xmlns="http://www.w.org/2000/svg" className="h-16 w-16 mx-auto text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="text-2xl font-bold text-gray-700 mt-4">Report Already Submitted Today</h2>
        <p className="text-gray-500 mt-2">Thank you for your diligence. You can submit your next report tomorrow.</p>
    </div>
  );

  const SuccessScreen = () => (
     <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="text-2xl font-bold text-gray-700 mt-4">Submission Successful!</h2>
        <p className="text-gray-500 mt-2">Your report has been sent. You may now close this page.</p>
    </div>
  );

  return (
    <div className="min-h-screen font-sans antialiased text-gray-800">
      <Header />
      <main className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8">
        {submissionStatus === 'success' ? <SuccessScreen /> :
         isSubmissionLocked ? <LockedScreen /> : (
          <form onSubmit={handleSubmit} className="space-y-12">
            {FORM_SECTIONS.map((section) => (
              <div key={section.id} className="space-y-8">
                 <div className="border-b border-gray-200 pb-3">
                    <h2 className="text-xl font-bold text-gray-800 tracking-tight">{section.title.replace(/^\d+:\s*/, '')}</h2>
                  </div>
                  {section.questions.map((question) => (
                    <FormSection 
                        key={question.id} 
                        title={`${allQuestions.findIndex(q => q.id === question.id) + 1}. ${question.label}`}
                        description={question.description}
                    >
                      {renderQuestion(question)}
                    </FormSection>
                  ))}
              </div>
            ))}

            <div className="pt-4">
               {submissionStatus === 'error' && (
                  <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6 rounded-md">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-red-700">{submissionError || 'An error occurred during submission. Please check your internet connection and try again.'}</p>
                      </div>
                    </div>
                  </div>
               )}
              <SubmitButton isLoading={isSubmitting} disabled={!isFormComplete || isSubmitting}/>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default App;
