const Footer = () => (
  <footer className="mt-16 border-t-4 border-accent bg-brand">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-sm text-white/80 sm:flex-row">
      <p className="font-display text-2xl font-extrabold text-accent">FoodJunction</p>
      <p>© {new Date().getFullYear()} FoodJunction. Made with ❤️ for food lovers.</p>
    </div>
  </footer>
);

export default Footer;
