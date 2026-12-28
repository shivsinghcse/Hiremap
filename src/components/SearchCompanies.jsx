import { useEffect, useState } from "react";

const placeholders = [
  "Search Airbnb...",
  "Search Stripe...",
  "Search Notion...",
  "Search your dream company...",
];

const SearchCompanies = ({ searchText, setSearchText }) => {
  const [placeholder, setPlaceholder] = useState("");


  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const type = () => {
      const currentPhrase = placeholders[phraseIndex];

      if (!isDeleting) {
        charIndex++;
        setPlaceholder(currentPhrase.slice(0, charIndex));

        if (charIndex === currentPhrase.length) {
          isDeleting = true;
          timeoutId = setTimeout(type, 1400);
          return;
        }
        timeoutId = setTimeout(type, 70);
      } else {
        charIndex--;
        setPlaceholder(currentPhrase.slice(0, charIndex));

        if (charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % placeholders.length;
        }
        timeoutId = setTimeout(type, 35);
      }
    };

    type();
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="mx-auto mt-12 w-full max-w-4xl space-y-4 px-6 text-center select-none">
        <h1 className="text-3xl text-text font-bold md:text-5xl">
            Find your <span className="text-info">dream</span> company
        </h1>
        <p className="text-base text-muted md:text-lg">
            Explore top companies and find where you belong.
        </p>
        <input
            className="w-full rounded-full border-2 border-border bg-surface-raised px-7 py-3 text-lg text-text shadow-sm transition placeholder:text-muted focus:border-info focus:outline-0 focus:ring-4 focus:ring-info/20 md:text-xl"
            type="text"
            name="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder={placeholder}
        />
    </div>
  )
}

export default SearchCompanies