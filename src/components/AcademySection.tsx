import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { GraduationCap, Award, Users } from 'lucide-react';
import academyStudents from '@/assets/academy-students.jpg';

const courses = [
  {
    icon: GraduationCap,
    title: 'Spa Therapy Certification',
    description: 'Master the art of luxury spa treatments and client care.',
  },
  {
    icon: Award,
    title: 'Whitening Techniques',
    description: 'Learn professional teeth whitening procedures and safety protocols.',
  },
  {
    icon: Users,
    title: 'Beauty Business Mastery',
    description: 'Build and grow your own successful beauty enterprise.',
  },
];

export const AcademySection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mb-4 text-foreground">
            CloseCall Academy
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform your passion for beauty into a thriving career with expert-led training programs
          </p>
        </div>

        <div className="mb-12">
          <img
            src={academyStudents}
            alt="CloseCall Academy Training Students"
            className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {courses.map((course, index) => (
            <Card
              key={index}
              className="p-8 text-center hover:shadow-lg transition-all duration-300 animate-fade-in border-2 border-accent/20 bg-card"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full mb-6">
                <course.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-3 text-foreground">
                {course.title}
              </h3>
              <p className="font-body text-muted-foreground mb-4">
                {course.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="gradient" size="lg" className="text-lg px-12 py-6 h-auto">
            Enroll Now
          </Button>
        </div>
      </div>
    </section>
  );
};
