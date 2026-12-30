import { useSearchParams } from 'react-router-dom';
import { FACULTY_MEMBERS } from '../data/faculty';
import PageHeader from '../components/PageHeader';

const DEPARTMENT_FILTERS = {
  leadership: 'Leadership & Diploma Programs',
  programming: 'Programming & Web',
  accounting: 'Accounting & Office',
  hardware: 'Hardware & Infrastructure',
  design: 'Design & Placements',
  typing: 'Typing & Office Applications',
  coaching: 'Academic & Spoken Coaching',
  nielit: 'NIELIT & Exam Preparation',
};

export default function FacultyPage() {
  const [searchParams] = useSearchParams();
  const deptParam = searchParams.get('dept');
  const activeDepartment = deptParam ? DEPARTMENT_FILTERS[deptParam] : null;

  const visibleFaculty = activeDepartment
    ? FACULTY_MEMBERS.filter((m) => m.department === activeDepartment)
    : FACULTY_MEMBERS;

  return (
    <div>
      <PageHeader
        badge="Our Faculty"
        title="Meet Our Faculty"
        subtitle="Experienced computer instructors and subject mentors guiding students across all courses."
        breadcrumb="Faculty"
      />

      {/* Faculty Directory Grid */}
      <section className="py-10 sm:py-14 bg-[#f3f8fd]/50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-3 border border-[#cbe2f5] rounded-2xl overflow-hidden shadow-xs bg-white">
            {visibleFaculty.map((member, idx) => {
              const isShadedTwoCol = (Math.floor(idx / 2) + (idx % 2)) % 2 === 1;
              const isShadedThreeCol = idx % 2 === 1;
              const hasRightBorderThreeCol = idx % 3 !== 2;

              return (
                <article
                  key={member.id}
                  className={`flex flex-col sm:flex-row items-center gap-3 sm:gap-4 p-3.5 sm:p-5 border-b border-[#cbe2f5] max-lg:odd:border-r ${
                    hasRightBorderThreeCol ? 'lg:border-r' : 'lg:border-r-0'
                  } transition-colors hover:bg-[#e6f2fb]/55 ${
                    isShadedTwoCol ? 'bg-[#f3f8fd]' : 'bg-white'
                  } ${isShadedThreeCol ? 'lg:bg-[#f3f8fd]' : 'lg:bg-white'}`}
                >
                  <div className="w-20 h-24 sm:w-22 sm:h-26 lg:w-24 lg:h-28 shrink-0 rounded-xl overflow-hidden border border-[#cbe2f5] bg-[#f3f8fd] shadow-xs">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>

                  <div className="flex-1 min-w-0 text-center space-y-1">
                    <h2 className="font-display font-bold text-sm sm:text-base lg:text-[17px] text-[#11284d] leading-snug">
                      {member.name}
                    </h2>
                    <p className="text-[11px] sm:text-xs lg:text-sm font-semibold text-[#0e79b8] leading-snug">
                      {member.role}
                    </p>
                    <p className="text-[11px] sm:text-xs lg:text-sm text-slate-600 leading-snug">
                      {member.subject}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
