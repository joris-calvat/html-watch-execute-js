let nextId = 0;

/**
 * internal function used in the interval loop. It checks all the elements matching the selector. It marks it with a dataset if not already found before
 * @param {*} selector
 * @param {*} callback
 * @param {*} id
 */
const watch = (selector, callback, id) => {
  // get all the pages elements matching the selector
  const elements = document.querySelectorAll(selector);
  // for any element found
  elements.forEach((element) => {
    if (element) {
      if (!element.dataset.watcherId) {
        element.dataset.watcherId = "";
      }
      const ids = element.dataset.watcherId;
      // in case you have many watchers. The element can match with several selectors. So it cumulates watchers ids
      if (ids.indexOf(id) === -1) {
        callback(element);
        element.dataset.watcherId = `${id} ${ids}`;
      }
    }
  });
};

/**
 * exposed function used to watch anything in the HTML page, and execute a callback when it match the selector. The callbacvk gets the DOM element matching the selector as a parameter.
 * @param {*} selector selector to find anything in the page, querySelectorAll is used behind the scene
 * @param {*} callback callback function called when the selector is matched, the callback will get the dom element as a parameter.
 * @param {*} interval optional, this is the time beetween current and next watch will be operated. It is a time interval in milliseconds.
 */
const watchHtmlTarget = (selector, callback, interval = 50) => {
  const id = `htmlWatcher${nextId}`;
  nextId += 1;

  window.setInterval(() => {
    watch(selector, callback, id);
  }, interval);
};

module.exports = { watchHtmlTarget: watchHtmlTarget };
