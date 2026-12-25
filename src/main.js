import '@fontsource/neucha/400.css'
import '@fontsource/patrick-hand-sc/400.css'
import $ from 'jquery'
import 'impress.js'
import './js/impress-loadnext.js'
import makeCodeBlocks from './js/jquery.makecode-blocks.js'

/* global impress */
makeCodeBlocks($)
impress().init()
$('code.js-blocks').blocks()
