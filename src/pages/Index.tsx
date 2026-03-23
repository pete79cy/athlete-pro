import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { Activity, BarChart3, Users, Target, ArrowRight, Timer, Trophy } from 'lucide-react';

const Index = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10 py-20 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary)/0.08),transparent_70%)]" />
        <div className="container mx-auto px-4 text-center relative">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <Activity className="h-4 w-4" />
            Performance Tracking Made Simple
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-foreground leading-tight">
            Track Your Athletic<br />
            <span className="text-primary">Journey</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-muted-foreground">
            Monitor performance, compare against qualification standards, and achieve your goals with data-driven insights.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button size="lg" className="gap-2 shadow-lg shadow-primary/25">
                  Go to Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/signup">
                  <Button size="lg" className="gap-2 shadow-lg shadow-primary/25">
                    Get Started Free
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline" className="gap-2">
                    Log In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3">Everything You Need</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Powerful tools designed for athletes, coaches, and administrators.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Timer,
                title: 'Performance Tracking',
                desc: 'Log and monitor your performances across multiple events. Track progress and identify areas for improvement.',
                color: 'text-blue-600 bg-blue-50',
              },
              {
                icon: Target,
                title: 'Standards Comparison',
                desc: 'Compare your performances against qualification standards for your age group. See exactly where you stand.',
                color: 'text-emerald-600 bg-emerald-50',
              },
              {
                icon: Users,
                title: 'Role-Based Access',
                desc: 'Different views for athletes, coaches, and admins. Everyone gets the tools they need for their role.',
                color: 'text-violet-600 bg-violet-50',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group bg-card border rounded-xl p-6 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary/[0.03] border-y">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Timer, value: '50+', label: 'Swimming Events' },
              { icon: BarChart3, value: 'Real-time', label: 'Progress Tracking' },
              { icon: Target, value: 'Instant', label: 'Standard Comparisons' },
              { icon: Trophy, value: 'All Ages', label: 'U14 to Senior' },
            ].map((stat) => (
              <div key={stat.label}>
                <stat.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Track Your Progress?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Join athletes and coaches using AthletePro to reach new heights.
          </p>
          {isAuthenticated ? (
            <Link to="/performances">
              <Button size="lg" className="gap-2">
                Record a Performance
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <Link to="/signup">
              <Button size="lg" className="gap-2 shadow-lg shadow-primary/25">
                Get Started Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Index;
