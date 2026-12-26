import { Navigate, useParams } from 'react-router-dom';
import { COURSES } from '../data/courses';

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const course = COURSES.find((c) => c.id === courseId);

  if (course?.detailPath) {
    return <Navigate to={course.detailPath} replace />;
  }

  return <Navigate to="/courses" replace />;
}
