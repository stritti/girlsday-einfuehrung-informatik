import $ from 'jquery'
import './js/impress.js'
import './js/impress-loadnext.js'
import makeCodeBlocks from './js/jquery.makecode-blocks.js'

/* global impress */
makeCodeBlocks($)
impress().init()
$('code.js-blocks').blocks()
