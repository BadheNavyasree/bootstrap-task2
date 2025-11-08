const gulp = require('gulp');
const nunjucksRender = require('gulp-nunjucks-render');
const htmlmin = require('gulp-htmlmin');
const cleanCSS = require('gulp-clean-css');
const uglify = require('gulp-uglify');

// ✅ Removed gulp-imagemin to fix the ESM error

const paths = {
  templates: 'src/templates/**/*.njk',
  css: 'src/assets/css/**/*.css',
  js: 'src/assets/js/**/*.js',
  dist: 'dist/'
};

// Compile Nunjucks templates
gulp.task('templates', () => {
  return gulp.src('src/templates/*.njk')
    .pipe(nunjucksRender({ path: ['src/templates/'] }))
    .pipe(htmlmin({ collapseWhitespace: true }))
    .pipe(gulp.dest(paths.dist));
});

// Minify CSS
gulp.task('styles', () => {
  return gulp.src(paths.css)
    .pipe(cleanCSS())
    .pipe(gulp.dest(paths.dist + 'css'));
});

// Minify JS
gulp.task('scripts', () => {
  return gulp.src(paths.js)
    .pipe(uglify())
    .pipe(gulp.dest(paths.dist + 'js'));
});

// ✅ Default task (images removed)
gulp.task('default', gulp.series('templates', 'styles', 'scripts'));
