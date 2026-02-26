interface Specialization {
  _id: string;
  name: string;
  publicSpecializationId: string;
}

interface Asker {
  name: string;
  image: string | null; // لاحظ أن المسار هنا يحتاج لربطه بالـ Base URL لاحقاً
}

interface Question {
  _id: string;
  content: string;
  status: string;
  asker: Asker;
  specializations: Specialization[];
  answersCount: number;
  answers: any[];
  createdAt: string;
  updatedAt: string;
}

export default Question;
