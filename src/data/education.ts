export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  /** Keep undefined until verified against current semester / graduation status. */
  status?: string;
  /** Keep undefined until confirmed whether to publish and latest value is verified. */
  cgpa?: string;
}

export const educationList: EducationItem[] = [
  {
    id: 'gcuf-bscs',
    degree: 'BS Computer Science',
    institution: 'Government College University Faisalabad (GCUF)',
    location: 'Faisalabad, Pakistan',
    // TODO(VERIFY): Confirm current semester/status and expected graduation date.
    status: undefined,
    // TODO(VERIFY): Confirm whether to publish CGPA (previously noted 3.46 after 6 semesters).
    cgpa: undefined,
  },
];
