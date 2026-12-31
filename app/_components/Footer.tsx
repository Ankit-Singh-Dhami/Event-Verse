import React from "react";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="border-t border-neutral-200 bg-white px-6 py-12 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-4">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
              EV
            </div>
            <span className="text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
              Event Verse
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            The official campus platform for discovering college events, instant
            registrations, and verified digital certificates.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h6 className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
            Platform
          </h6>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="#timeline"
                className="transition hover:text-blue-600 dark:hover:text-blue-400"
              >
                Timeline
              </a>
            </li>
            <li>
              <a
                href="#organizers"
                className="transition hover:text-blue-600 dark:hover:text-blue-400"
              >
                Organizers
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="transition hover:text-blue-600 dark:hover:text-blue-400"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h6 className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
            Connect
          </h6>
          <div className="flex items-center gap-4">
            <a
              href="#"
              aria-label="Twitter"
              className="rounded-lg border border-neutral-200 p-2 transition hover:border-blue-500 hover:text-blue-600 dark:border-neutral-800 dark:hover:text-blue-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="rounded-lg border border-neutral-200 p-2 transition hover:border-blue-500 hover:text-blue-600 dark:border-neutral-800 dark:hover:text-blue-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="rounded-lg border border-neutral-200 p-2 transition hover:border-blue-500 hover:text-blue-600 dark:border-neutral-800 dark:hover:text-blue-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row dark:border-neutral-800">
        <p>© {new Date().getFullYear()} Event Verse. All rights reserved.</p>
        <p>Built for students, clubs &amp; campus organizers.</p>
      </div>
    </footer>
  );
};

export default Footer;
