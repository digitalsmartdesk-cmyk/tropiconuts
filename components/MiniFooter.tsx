export default function MiniFooter() {
  return (
    <footer className="bg-footer py-5.5 text-cream/50">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-2.5 px-[16px] text-center font-body text-xs sm:flex-row sm:justify-between sm:px-7 sm:text-left md:px-10">
        <div>© 2026 Tropico Nuts Pvt Ltd · Secure checkout</div>
        <div className="flex gap-5 sm:gap-5.5">
          <a href="#" className="hover:text-white">
            Help
          </a>
          <a href="#" className="hover:text-white">
            Privacy
          </a>
          <a href="#" className="hover:text-white">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
