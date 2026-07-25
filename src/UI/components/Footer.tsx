export const Footer = () => {
  return (
    <footer className="w-full py-md px-margin-mobile md:px-lg flex flex-col md:flex-row justify-between items-center gap-base bg-surface-container-low mt-auto border-t border-outline-variant/20">
      <div className="flex flex-col md:flex-row items-center gap-md">
        <span className="text-label-lg font-black text-on-surface">CITY GUESS</span>
        <span className="text-body-md text-on-surface-variant">© 2026 City Guess. All rights reserved.</span>
      </div>
      <div className="flex gap-lg">
        <a className="text-label-md text-on-surface-variant hover:text-primary transition-colors" href="https://unsplash.com/" target="_blank" rel="noopener noreferrer">Image Source</a>
        <a className="text-label-md text-on-surface-variant hover:text-primary transition-colors" href="#">Game Rules</a>
        <a className="text-label-md text-on-surface-variant hover:text-primary transition-colors" href="#">Support</a>
      </div>
    </footer>
  );
};
