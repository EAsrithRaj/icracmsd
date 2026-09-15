export const registration = [
  {
    audience: 'Research Scholars',
    fee: '₹1,200',
    description: 'Applicable to research scholars.',
  },
  {
    audience: 'Faculty',
    fee: '₹1,500',
    description: 'Applicable to faculty members.',
  },
  {
    audience: 'Industry Participants',
    fee: '₹2,000',
    description: 'Applicable to participants from industry.',
  },
] as const;

export const registrationStatus = 'unknown' as const;
