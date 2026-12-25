/**
 * Module to load next impress file if attribute "data-next-impress" is defined.
 * e.g.: <section id="Last" class="step"  data-next-impress="develop.html">...</section>
 */

/* global document */
;(function (document) {
  'use strict'

  // load next page when moving forward from a step with the attribute
  document.addEventListener('impress:stepleave', function (event) {
    const nextImpress = event.target.dataset.nextImpress
    if (nextImpress !== undefined && event.detail.next === event.target.nextElementSibling) {
      window.location = nextImpress
    }
  })
})(document)
