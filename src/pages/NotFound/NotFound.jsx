import Button from "@/components/ui/Button/Button";
import "./NotFound.css";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" noindex />
      <section className="notfound container">
        <p className="notfound__code">404</p>
        <h1 className="notfound__title">Page not found</h1>
        <p className="notfound__text">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Button href="/">Back to home</Button>
      </section>
    </>
  );
}
