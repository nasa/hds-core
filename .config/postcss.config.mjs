import autoprefixer from 'autoprefixer';
import discardComments from 'postcss-discard-comments';
import cssnano from 'cssnano';

import hdsStamp from './postcss-hds-stamp.mjs';

const plugins = [autoprefixer(), discardComments()];

if (process.env.MINIFY === 'true' || process.env.NODE_ENV === 'production') {
  // cssnano 10 runs its default preset when no `preset` is given, and throws
  // on preset names like 'default'. Targets come from package.json
  // `browserslist`, not cssnano's built-in default query.
  plugins.push(cssnano());
}

// Last: the version banner must outlive comment discarding and minification.
plugins.push(hdsStamp());

export default { plugins };
