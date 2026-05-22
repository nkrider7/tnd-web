import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="section-padding container-editorial flex min-h-screen flex-col justify-center">
      <p className="font-grotesk mb-6 text-xs font-semibold uppercase tracking-[0.12em] text-stone">
        Page not found
      </p>
      <h1 className="font-editorial text-display-section max-w-3xl font-normal text-charcoal">
        This path has no policy yet.
      </h1>
      <p className="font-grotesk text-body-large mt-8 max-w-xl text-stone">
        Return to the Trinetra Niti Dal homepage to continue exploring the
        vision, manifesto, and movement.
      </p>
      <div className="mt-10">
        <Button href="/" variant="primary">
          Back to Home
        </Button>
      </div>
    </main>
  );
}
