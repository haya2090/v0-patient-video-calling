export interface Hospital {
  id: string
  name: string
  location: string
  specialties: string[]
  rating: number
  contact: string
  address: string
  emergency: boolean
}

export interface Doctor {
  id: string
  name: string
  specialty: string
  hospital: string
  experience: number
  rating: number
  contact: string
}

export const mumbaiHospitals: Hospital[] = [
  {
    id: "1",
    name: "Lilavati Hospital and Research Centre",
    location: "Bandra West",
    specialties: ["Cardiology", "Neurology", "Oncology", "Orthopedics", "Gastroenterology"],
    rating: 4.5,
    contact: "+91 22 2640 0000",
    address: "A-791, Bandra Reclamation, Bandra West, Mumbai - 400050",
    emergency: true,
  },
  {
    id: "2",
    name: "Kokilaben Dhirubhai Ambani Hospital",
    location: "Andheri West",
    specialties: ["Cardiology", "Neurosurgery", "Oncology", "Transplant", "Pediatrics"],
    rating: 4.7,
    contact: "+91 22 3069 8888",
    address: "Rao Saheb Achutrao Patwardhan Marg, Four Bungalows, Andheri West, Mumbai - 400053",
    emergency: true,
  },
  {
    id: "3",
    name: "Breach Candy Hospital",
    location: "South Mumbai",
    specialties: ["Cardiology", "Orthopedics", "General Surgery", "Gynecology", "Pediatrics"],
    rating: 4.4,
    contact: "+91 22 2367 1888",
    address: "60-A, Bhulabhai Desai Road, Mumbai - 400026",
    emergency: true,
  },
  {
    id: "4",
    name: "Jaslok Hospital and Research Centre",
    location: "South Mumbai",
    specialties: ["Cardiology", "Neurology", "Oncology", "Nephrology", "Gastroenterology"],
    rating: 4.3,
    contact: "+91 22 6657 3333",
    address: "15, Dr. G Deshmukh Marg, Pedder Road, Mumbai - 400026",
    emergency: true,
  },
  {
    id: "5",
    name: "Hinduja Hospital",
    location: "Mahim",
    specialties: ["Cardiology", "Neurology", "Orthopedics", "Gastroenterology", "Urology"],
    rating: 4.6,
    contact: "+91 22 2445 2222",
    address: "Veer Savarkar Marg, Mahim, Mumbai - 400016",
    emergency: true,
  },
  {
    id: "6",
    name: "Nanavati Super Speciality Hospital",
    location: "Vile Parle",
    specialties: ["Cardiology", "Oncology", "Neurology", "Orthopedics", "Transplant"],
    rating: 4.5,
    contact: "+91 22 2626 7500",
    address: "S.V. Road, Vile Parle West, Mumbai - 400056",
    emergency: true,
  },
  {
    id: "7",
    name: "Tata Memorial Hospital",
    location: "Parel",
    specialties: ["Oncology", "Cancer Surgery", "Radiation Oncology", "Medical Oncology"],
    rating: 4.8,
    contact: "+91 22 2417 7000",
    address: "Dr Ernest Borges Marg, Parel, Mumbai - 400012",
    emergency: true,
  },
  {
    id: "8",
    name: "Wockhardt Hospital",
    location: "Mumbai Central",
    specialties: ["Cardiology", "Orthopedics", "Neurology", "Gastroenterology", "Urology"],
    rating: 4.2,
    contact: "+91 22 2498 3636",
    address: "1877, Dr Anandrao Nair Marg, Mumbai Central, Mumbai - 400011",
    emergency: true,
  },
]

export const topDoctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Ramakanta Panda",
    specialty: "Cardiothoracic Surgery",
    hospital: "Kokilaben Dhirubhai Ambani Hospital",
    experience: 30,
    rating: 4.9,
    contact: "+91 22 3069 8888",
  },
  {
    id: "2",
    name: "Dr. Devi Shetty",
    specialty: "Cardiac Surgery",
    hospital: "Nanavati Super Speciality Hospital",
    experience: 35,
    rating: 4.9,
    contact: "+91 22 2626 7500",
  },
  {
    id: "3",
    name: "Dr. Suresh Advani",
    specialty: "Medical Oncology",
    hospital: "Jaslok Hospital",
    experience: 40,
    rating: 4.8,
    contact: "+91 22 6657 3333",
  },
  {
    id: "4",
    name: "Dr. Aashish Contractor",
    specialty: "Cardiology",
    hospital: "Breach Candy Hospital",
    experience: 25,
    rating: 4.7,
    contact: "+91 22 2367 1888",
  },
  {
    id: "5",
    name: "Dr. Rahul Pandit",
    specialty: "Critical Care",
    hospital: "Hinduja Hospital",
    experience: 20,
    rating: 4.6,
    contact: "+91 22 2445 2222",
  },
]

export function getHospitalsBySpecialty(specialty: string): Hospital[] {
  return mumbaiHospitals.filter((hospital) =>
    hospital.specialties.some((s) => s.toLowerCase().includes(specialty.toLowerCase())),
  )
}

export function getDoctorsBySpecialty(specialty: string): Doctor[] {
  return topDoctors.filter((doctor) => doctor.specialty.toLowerCase().includes(specialty.toLowerCase()))
}
