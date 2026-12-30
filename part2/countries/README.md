# countries

Full Stack Open Part 2, exercises 2.18-2.20.

Search countries from the REST Countries API. When a single country
is shown, its capital, area, languages, flag and current weather are
displayed. The weather comes from OpenWeatherMap and needs an API key
provided as the environment variable `VITE_SOME_KEY`, for example:

    VITE_SOME_KEY=your_key_here npm run dev

On Windows PowerShell:

    $env:VITE_SOME_KEY="your_key_here"; npm run dev
