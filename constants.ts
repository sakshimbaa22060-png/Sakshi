import { FormSectionConfig, QuestionType } from './types';

export const FORM_SECTIONS: FormSectionConfig[] = [
  {
    id: 'section_generic',
    title: '1: Generic',
    questions: [
      {
        id: 'site_id',
        type: QuestionType.SHORT_TEXT,
        label: 'Site ID',
        placeholder: 'Enter Site ID',
      },
      {
        id: 'site_name',
        type: QuestionType.SHORT_TEXT,
        label: 'Site Name',
        placeholder: 'Enter Site Name',
      },
      {
        id: 'report_date',
        type: QuestionType.DATE,
        label: 'Date',
      },
      {
        id: 'brand_name',
        type: QuestionType.SHORT_TEXT,
        label: 'Brand Name',
        placeholder: 'Enter Brand Name',
      },
    ],
  },
  {
    id: 'section_fixtures',
    title: '2: Fixture Details',
    questions: [
      {
        id: 'walls_number',
        type: QuestionType.SHORT_TEXT,
        label: 'Number of 2ft & 4ft walls?',
        placeholder: 'e.g., 5',
      },
      {
        id: 'walls_photo',
        type: QuestionType.PHOTO,
        label: 'Photo of wall fixture with proper display.',
        description: 'Image size should not exceed 2MB.',
      },
      {
        id: 'walls_density',
        type: QuestionType.NUMBER,
        label: 'Density in each wall',
        placeholder: 'Enter a number',
      },
      {
        id: 'gondolas_number',
        type: QuestionType.SHORT_TEXT,
        label: 'Number of gondolas?',
        placeholder: 'e.g., 3',
      },
      {
        id: 'gondolas_photo',
        type: QuestionType.PHOTO,
        label: 'Photo of gondolas with proper display.',
        description: 'Image size should not exceed 2MB.',
      },
      {
        id: 'gondolas_density',
        type: QuestionType.NUMBER,
        label: 'Density in each gondola',
        placeholder: 'Enter a number',
      },
      {
        id: 'iway_browser_number',
        type: QuestionType.SHORT_TEXT,
        label: "Number of 'I WAY' browsers?",
        placeholder: 'e.g., 2',
      },
      {
        id: 'iway_browser_photo',
        type: QuestionType.PHOTO,
        label: "Photo of 'I WAY' browser with proper display.",
        description: 'Image size should not exceed 2MB.',
      },
      {
        id: 'iway_browser_density',
        type: QuestionType.NUMBER,
        label: "Density in each 'I WAY' browser",
        placeholder: 'Enter a number',
      },
      {
        id: 'multiway_browser_number',
        type: QuestionType.SHORT_TEXT,
        label: 'Number of 2-way, 4-way, or 8-way browsers?',
        placeholder: 'e.g., 4',
      },
      {
        id: 'multiway_browser_photo',
        type: QuestionType.PHOTO,
        label: 'Photo of 2-way, 4-way, or 8-way browser.',
        description: 'Image size should not exceed 2MB.',
      },
      {
        id: 'multiway_browser_density',
        type: QuestionType.NUMBER,
        label: 'Density in each multi-way browser',
        placeholder: 'Enter a number',
      },
      {
        id: 'tables_number',
        type: QuestionType.SHORT_TEXT,
        label: 'Number of tables?',
        placeholder: 'e.g., 6',
      },
      {
        id: 'tables_photo',
        type: QuestionType.PHOTO,
        label: 'Photo of tables with proper display.',
        description: 'Image size should not exceed 2MB.',
      },
      {
        id: 'tables_density',
        type: QuestionType.NUMBER,
        label: 'Density in each table',
        placeholder: 'Enter a number',
      },
    ],
  },
  {
    id: 'section_misc',
    title: '3: Miscellaneous',
    questions: [
      {
        id: 'correct_size_tags',
        type: QuestionType.MCQ,
        label: 'Do all articles have correct size tags?',
        options: [
          { label: 'Yes', value: 'yes' },
          { label: 'No', value: 'no' },
          { label: 'N/A', value: 'na' },
        ],
      },
      {
        id: 'merchandise_display_logic',
        type: QuestionType.TEXT,
        label: 'Explain the merchandise display logic.',
        placeholder: 'Explain the display logic here...',
      },
      {
        id: 'fixtures_planogram',
        type: QuestionType.MCQ,
        label: 'Are all fixtures displayed as per the planogram?',
        options: [
          { label: 'Yes', value: 'yes' },
          { label: 'No', value: 'no' },
          { label: 'N/A', value: 'na' },
        ],
      },
      {
        id: 'offer_signages',
        type: QuestionType.MCQ,
        label: 'Do all offer signages match the current promotion?',
        options: [
          { label: 'Yes', value: 'yes' },
          { label: 'No', value: 'no' },
          { label: 'N/A', value: 'na' },
        ],
      },
    ],
  },
];