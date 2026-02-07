
export interface Employee {
  id: string;
  name: string;
  phone: string;
  company: string;
  passportNumber: string;
  expiryDate: string;
  status: 'With Employee' | 'With Company' | 'Transferred';
}

export const employees: Employee[] = [
  {
    id: '10100084',
    name: 'Elias Chukrallah',
    phone: '971506262836',
    company: 'EXTRACO Sharjah',
    passportNumber: 'LR2204079',
    expiryDate: '8/3/2031',
    status: 'With Employee',
  },
  {
    id: '10100117',
    name: 'Mohamad Zubair',
    phone: '971562601857',
    company: 'EXTRACO Sharjah',
    passportNumber: 'BG5098594',
    expiryDate: '10/21/2030',
    status: 'With Employee',
  },
  {
    id: '10100119',
    name: 'Thippiriyarath Porinchu Davis',
    phone: '971562601979',
    company: 'EXTRACO Sharjah',
    passportNumber: '10546727',
    expiryDate: '5/12/2035',
    status: 'With Employee',
  },
  {
    id: '10100184',
    name: 'Mushtaq Ahmed',
    phone: '971508156805',
    company: 'EXTRACO Sharjah',
    passportNumber: 'EP1154663',
    expiryDate: '7/20/2025',
    status: 'With Company',
  },
    {
    id: '10100204',
    name: 'Somasundaram Rajaswamy',
    phone: '971562601263',
    company: 'EXTRACO Sharjah',
    passportNumber: 'T8111906',
    expiryDate: '3/12/2031',
    status: 'Transferred',
  },
];
