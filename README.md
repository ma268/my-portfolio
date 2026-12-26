# My Personal Portfolio Site

Welcome to my personal portfolio site.\
This was built using using React with Create-React-App and TailwindCss.

## To run the project

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

After the bundle is built, `scripts/prerender.js` renders the page into `build/index.html` and writes a Markdown copy to `build/index.md`, so crawlers and AI agents can read the site without JavaScript.

The server also needs the rules in `hosting/agent-rules.htaccess` merged into the `.htaccess` in the web root. When projects or links change, update `public/llms.txt` and `public/sitemap.xml` too.

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.
