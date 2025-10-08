import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import gsap from "gsap";

const Index = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simple GSAP fade-in animations
    if (titleRef.current) {
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out"
      });
    }

    if (contentRef.current) {
      gsap.from(contentRef.current.children, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.15,
        delay: 0.3,
        ease: "power2.out"
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-foreground">
      <div className="container mx-auto px-6 py-16 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1
            ref={titleRef}
            className="text-64px md:text-80px font-bold tracking-tight mb-6"
            style={{
              background:
                "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}
          >
            evolve boilerplate
          </h1>
          <p className="text-xl md:text-28px text-muted-foreground max-w-3xl mx-auto">
            start building your project by removing this page using these themes
          </p>
        </div>

        <div ref={contentRef} className="space-y-16">
          {/* Typography Showcase */}
          <section>
            <h2 className="text-40px font-bold mb-8 text-primary">
              typography system
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8 bg-evolve-charleston-green border-2 border-primary/30">
                <p className="text-sm text-muted-foreground mb-4 uppercase tracking-wider">
                  primary font
                </p>
                <h3 className="text-32px font-bricolage font-bold mb-3">
                  font-bricolage
                </h3>
                <p className="text-lg font-bricolage text-muted-foreground mb-4">
                  bricolage grotesque is the main display font
                </p>
                <div className="space-y-2 font-bricolage">
                  <p className="text-sm">abcdefghijklmnopqrstuvwxyz</p>
                  <p className="text-sm">0123456789</p>
                </div>
              </Card>

              <Card className="p-8 bg-evolve-charleston-green border-2 border-secondary/30">
                <p className="text-sm text-muted-foreground mb-4 uppercase tracking-wider">
                  secondary font
                </p>
                <h3 className="text-32px font-rg font-bold mb-3">font-rg</h3>
                <p className="text-lg font-rg text-muted-foreground mb-4">
                  random grotesque for alternative styling
                </p>
                <div className="space-y-2 font-rg">
                  <p className="text-sm">abcdefghijklmnopqrstuvwxyz</p>
                  <p className="text-sm">0123456789</p>
                </div>
              </Card>
            </div>
          </section>

          {/* Color Palette */}
          <section>
            <h2 className="text-40px font-bold mb-8 text-primary">
              brand colors
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              <div>
                <div className="h-32 rounded-20px bg-evolve-lavender-indigo shadow-button mb-3" />
                <p className="text-sm text-muted-foreground">lavender indigo</p>
                <p className="text-xs text-muted-foreground/60 font-mono">
                  evolve-lavender-indigo
                </p>
              </div>
              <div>
                <div className="h-32 rounded-20px bg-evolve-bright-turquoise shadow-button mb-3" />
                <p className="text-sm text-muted-foreground">
                  bright turquoise
                </p>
                <p className="text-xs text-muted-foreground/60 font-mono">
                  evolve-bright-turquoise
                </p>
              </div>
              <div>
                <div className="h-32 rounded-20px bg-evolve-heliotrope shadow-button mb-3" />
                <p className="text-sm text-muted-foreground">heliotrope</p>
                <p className="text-xs text-muted-foreground/60 font-mono">
                  evolve-heliotrope
                </p>
              </div>
              <div>
                <div className="h-32 rounded-20px bg-evolve-flame shadow-button mb-3" />
                <p className="text-sm text-muted-foreground">flame</p>
                <p className="text-xs text-muted-foreground/60 font-mono">
                  evolve-flame
                </p>
              </div>
              <div>
                <div className="h-32 rounded-20px bg-evolve-pink shadow-button mb-3" />
                <p className="text-sm text-muted-foreground">pink</p>
                <p className="text-xs text-muted-foreground/60 font-mono">
                  evolve-pink
                </p>
              </div>
              <div>
                <div className="h-32 rounded-20px bg-evolve-inchworm shadow-button mb-3" />
                <p className="text-sm text-muted-foreground">inchworm</p>
                <p className="text-xs text-muted-foreground/60 font-mono">
                  evolve-inchworm
                </p>
              </div>
              <div>
                <div className="h-32 rounded-20px bg-evolve-yellow shadow-button mb-3" />
                <p className="text-sm text-muted-foreground">yellow</p>
                <p className="text-xs text-muted-foreground/60 font-mono">
                  evolve-yellow
                </p>
              </div>
              <div>
                <div className="h-32 rounded-20px bg-evolve-jasper shadow-button mb-3" />
                <p className="text-sm text-muted-foreground">jasper</p>
                <p className="text-xs text-muted-foreground/60 font-mono">
                  evolve-jasper
                </p>
              </div>
              <div>
                <div className="h-32 rounded-20px bg-evolve-polished-pine shadow-button mb-3" />
                <p className="text-sm text-muted-foreground">polished pine</p>
                <p className="text-xs text-muted-foreground/60 font-mono">
                  evolve-polished-pine
                </p>
              </div>
              <div>
                <div className="h-32 rounded-20px bg-evolve-willpower-orange shadow-button mb-3" />
                <p className="text-sm text-muted-foreground">
                  willpower orange
                </p>
                <p className="text-xs text-muted-foreground/60 font-mono">
                  evolve-willpower-orange
                </p>
              </div>
            </div>
          </section>

          {/* Shadow & Effects */}
          <section>
            <h2 className="text-40px font-bold mb-8 text-primary">
              shadows & effects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-8 bg-evolve-charleston-green shadow-button">
                <h3 className="text-22px font-bold mb-2">shadow-button</h3>
                <p className="text-sm text-muted-foreground">
                  standard button shadow
                </p>
              </Card>
              <Card className="p-8 bg-evolve-charleston-green shadow-button-popped">
                <h3 className="text-22px font-bold mb-2">
                  shadow-button-popped
                </h3>
                <p className="text-sm text-muted-foreground">
                  elevated button effect
                </p>
              </Card>
              <Card className="p-8 bg-evolve-charleston-green shadow-challenges-card">
                <h3 className="text-22px font-bold mb-2">
                  shadow-challenges-card
                </h3>
                <p className="text-sm text-muted-foreground">
                  card depth effect
                </p>
              </Card>
            </div>
          </section>

          {/* Button Examples */}
          <section>
            <h2 className="text-40px font-bold mb-8 text-primary">
              components
            </h2>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="shadow-button-popped">
                primary button
              </Button>
              <Button
                size="lg"
                variant="secondary"
                className="shadow-button-popped"
              >
                secondary button
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="shadow-tick-normal"
              >
                outline button
              </Button>
              <Button
                size="lg"
                variant="destructive"
                className="shadow-button-popped"
              >
                destructive button
              </Button>
            </div>
          </section>

          {/* Border Radius */}
          <section>
            <h2 className="text-40px font-bold mb-8 text-primary">
              border radius system
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="h-24 bg-primary rounded-10px mb-3" />
                <p className="text-sm text-muted-foreground">rounded-10px</p>
              </div>
              <div>
                <div className="h-24 bg-secondary rounded-18px mb-3" />
                <p className="text-sm text-muted-foreground">rounded-18px</p>
              </div>
              <div>
                <div className="h-24 bg-accent rounded-20px mb-3" />
                <p className="text-sm text-muted-foreground">rounded-20px</p>
              </div>
              <div>
                <div className="h-24 bg-evolve-heliotrope rounded-40px mb-3" />
                <p className="text-sm text-muted-foreground">rounded-40px</p>
              </div>
            </div>
          </section>

          {/* Animations Available */}
          <section>
            <h2 className="text-40px font-bold mb-8 text-primary">
              available animations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-6 bg-evolve-charleston-green border border-border">
                <code className="text-sm text-secondary">
                  animate-text-reveal
                </code>
                <p className="text-xs text-muted-foreground mt-2">
                  fade in with scale
                </p>
              </Card>
              <Card className="p-6 bg-evolve-charleston-green border border-border">
                <code className="text-sm text-secondary">
                  animate-infinite-scroll
                </code>
                <p className="text-xs text-muted-foreground mt-2">
                  continuous scroll effect
                </p>
              </Card>
              <Card className="p-6 bg-evolve-charleston-green border border-border">
                <code className="text-sm text-secondary">
                  animate-particle-float
                </code>
                <p className="text-xs text-muted-foreground mt-2">
                  floating particle effect
                </p>
              </Card>
              <Card className="p-6 bg-evolve-charleston-green border border-border">
                <code className="text-sm text-secondary">
                  animate-page-peel
                </code>
                <p className="text-xs text-muted-foreground mt-2">
                  page turn transition
                </p>
              </Card>
            </div>
          </section>

          {/* Credit */}
          <div className="text-center pt-16 pb-8 border-t border-border">
            <p className=" text-xl text-muted-foreground">
              created by Arnab for helping to develop new projects
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
