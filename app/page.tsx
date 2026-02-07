export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <h1 className="text-6xl font-bold text-center mb-8 bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
          ScholarPass
        </h1>
        <p className="text-xl text-center text-muted-foreground mb-12">
          AI-Powered Personalized Learning Platform
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 bg-card rounded-lg border border-border">
            <h3 className="text-lg font-semibold mb-2">🎯 Skill Assessments</h3>
            <p className="text-sm text-muted-foreground">
              Identify knowledge gaps with AI-powered assessments
            </p>
          </div>
          <div className="p-6 bg-card rounded-lg border border-border">
            <h3 className="text-lg font-semibold mb-2">🗺️ Learning Roadmaps</h3>
            <p className="text-sm text-muted-foreground">
              Get personalized learning paths tailored to your goals
            </p>
          </div>
          <div className="p-6 bg-card rounded-lg border border-border">
            <h3 className="text-lg font-semibold mb-2">👥 Study Buddies</h3>
            <p className="text-sm text-muted-foreground">
              Connect with peers for collaborative learning
            </p>
          </div>
        </div>
        <div className="text-center mt-12">
          <a
            href="/login"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary-hover px-8 py-3"
          >
            Get Started
          </a>
        </div>
      </div>
    </main>
  );
}
