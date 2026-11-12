import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';

// Font Awesome's CSS is imported above (bundled, SSR-safe); don't let the library inject it again at runtime.
config.autoAddCss = false;
