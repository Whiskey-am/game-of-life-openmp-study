# When Does Parallelism Pay Off?

A website built for NYU's Introduction to Web Design course. It uses my OpenMP experiment with Conway’s Game of Life to explore how grid size and thread count affect runtime.

- [Home](index.html) introduces the rules of the Game of Life with a blinker pattern.
- [Experiment](experiment.html) explains how threads share the work and how I timed 1,000 generations.
- [Results](results.html) lets you choose a grid size, compare runtimes across five thread counts, and see which configuration was fastest in the experiment.

Open `index.html` in a browser to view the site locally. The site uses HTML, CSS, JavaScript, and SVG.

## Image credit

The Golly screenshot is credited to Andrew Trevorrow and Tomas Rokicki on [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Turing_Machine_in_Golly.png) and is available under the [GNU GPL v2 or later](https://www.gnu.org/licenses/old-licenses/gpl-2.0.en.html).