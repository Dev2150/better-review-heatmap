(()=>{var he=Object.defineProperty,me=Object.defineProperties;var pe=Object.getOwnPropertyDescriptors;var X=Object.getOwnPropertySymbols;var de=Object.prototype.hasOwnProperty,ge=Object.prototype.propertyIsEnumerable;var F=Math.pow,z=(e,t,n)=>t in e?he(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,$=(e,t)=>{for(var n in t||(t={}))de.call(t,n)&&z(e,n,t[n]);if(X)for(var n of X(t))ge.call(t,n)&&z(e,n,t[n]);return e},q=(e,t)=>me(e,pe(t));var D=(e,t,n)=>z(e,typeof t!="symbol"?t+"":t,n);var J=`/* Cal-HeatMap CSS */

.cal-heatmap-container {
	display: block;
}

.cal-heatmap-container .graph
{
	font-family: "Lucida Grande", Lucida, Verdana, sans-serif;
}

.cal-heatmap-container .graph-label
{
	fill: #999;
	font-size: 10px
}

.cal-heatmap-container .graph, .cal-heatmap-container .graph-legend rect {
	shape-rendering: crispedges
}

.cal-heatmap-container .graph-rect
{
	fill: #ededed
}

.cal-heatmap-container .graph-subdomain-group rect:hover
{
	stroke: #000;
	stroke-width: 1px
}

.cal-heatmap-container .subdomain-text {
	font-size: 8px;
	fill: #999;
	pointer-events: none
}

.cal-heatmap-container .hover_cursor:hover {
	cursor: pointer
}

.cal-heatmap-container .qi {
	background-color: #999;
	fill: #999
}

/*
Remove comment to apply this style to date with value equal to 0
.q0
{
	background-color: #fff;
	fill: #fff;
	stroke: #ededed
}
*/

.cal-heatmap-container .q1
{
	background-color: #dae289;
	fill: #dae289
}

.cal-heatmap-container .q2
{
	background-color: #cedb9c;
	fill: #9cc069
}

.cal-heatmap-container .q3
{
	background-color: #b5cf6b;
	fill: #669d45
}

.cal-heatmap-container .q4
{
	background-color: #637939;
	fill: #637939
}

.cal-heatmap-container .q5
{
	background-color: #3b6427;
	fill: #3b6427
}

.cal-heatmap-container rect.highlight
{
	stroke:#444;
	stroke-width:1
}

.cal-heatmap-container text.highlight
{
	fill: #444
}

.cal-heatmap-container rect.highlight-now
{
	stroke: red
}

.cal-heatmap-container text.highlight-now
{
	fill: red;
	font-weight: 800
}

.cal-heatmap-container .domain-background {
	fill: none;
	shape-rendering: crispedges
}

.cal-heatmap-container .day-name-rect {
	fill: transparent;
}

.cal-heatmap-container .day-name-text {
	font-size: 10px;
	fill: #999;
}

.ch-tooltip {
	padding: 10px;
	background: #222;
	color: #bbb;
	font-size: 12px;
	line-height: 1.4;
	width: 140px;
	position: absolute;
	z-index: 99999;
	text-align: center;
	border-radius: 2px;
	box-shadow: 2px 2px 2px rgba(0,0,0,0.2);
	display: none;
	box-sizing: border-box;
}

.ch-tooltip::after{
	position: absolute;
	width: 0;
	height: 0;
	border-color: transparent;
	border-style: solid;
	content: "";
	padding: 0;
	display: block;
	bottom: -6px;
	left: 50%;
	margin-left: -6px;
    border-width: 6px 6px 0;
    border-top-color: #222;
}
`;var Q=`/* 
This file is part of the Review Heatmap add-on for Anki

Custom Heatmap CSS

Copyright: (c) 2016-2022 Glutanimate <https://glutanimate.com/>
License: GNU AGPLv3 <https://www.gnu.org/licenses/agpl.html>
*/

/* Special classes:
"rh-platform-mac": Set when run on macOS
"rh-platform-win": Set when run on Windows
"rh-platform-lin": Set when run on Linux
"rh-theme-olive", "rh-theme-lime", "rh-theme-ice",
    "rh-theme-magenta", "rh-theme-flame": Set when respective theme active
"rh-mode-year": Set when calendar set to year mode
"rh-mode-months": Set when calendar set to months mode
"rh-view-deckbrowser", "rh-view-overview", "rh-view-stats": Set when drawn
    on respective view
"rh-disable-stats": Set when streak stats disabled
"rh-disable-heatmap": Set when heatmap disabled
"night_mode": Set when night mode active (provided by Night Mode add-on)
*/

/* General layout */
/* ################################################################### */

.rh-container {
    margin-top: 1em;
}

/* Daily workload alongside Anki's existing study summary. */
.rh-today-progress {
    display: inline-flex;
    align-items: center;
    gap: 0.2em;
    margin-inline-start: 0.4em;
    vertical-align: middle;
    white-space: nowrap;
    font-size: 0.85em;
    text-align: left;
}
.rh-today-progress-track {
    display: inline-flex;
    flex: none;
    justify-content: flex-start;
    direction: ltr;
    width: 7rem;
    height: 0.5rem;
    overflow: hidden;
    border: 1px solid rgba(128, 128, 128, 0.35);
    border-radius: 999px;
    background: rgba(128, 128, 128, 0.2);
}
.rh-today-progress-fill {
    display: block;
    flex: none;
    margin: 0;
    height: 100%;
    border-radius: inherit;
}
.rh-today-progress-label {
    /* Reserve trailing space so the percentage stays beside the bar. */
    width: 10ch;
    flex: none;
    text-align: left;
    font-variant-numeric: tabular-nums;
}

.heatmap {
    display: inline-flex;
    align-items: flex-start;
}
.heatmap-controls {
    position: relative;
    display: grid;
    grid-template-columns: repeat(2, 22px);
    gap: 8px;
    /* Three 22px rows and two gaps span the calendar's seven day rows. */
    margin: 1px 0 0 8px;
}

/* Heatmap graph adjustments */
/* ################################################################### */

.cal-heatmap-container .graph {
    font-family: unset;
}
.graph-label {
    fill: #808080;
}

/* Graph rects */
/* Days answer to the left and middle buttons, so they keep the pointer. */
.rh-container .cal-heatmap-container .graph-rect {
    cursor: pointer;
}
/* Period picker: the selected days share this border (set inline). */
.rh-container {
    --rh-period-stroke: #000;
}
.night_mode .rh-container {
    --rh-period-stroke: #fff;
}
.cal-heatmap-container rect.highlight-now {
    stroke: black;
}
.cal-heatmap-container rect.highlight {
    stroke: #E9002E;
}
.cal-heatmap-container .graph-rect {
    fill: #eaeaea;
}
.night_mode .cal-heatmap-container .graph-rect {
    fill: #222222;
}

/* Heatmap hover tooltip */
/* ################################################################### */

.ch-tooltip {
    color: rgb(240, 240, 240);
    animation: 0.5s ease 0s normal forwards 1 fadein;
    -webkit-animation: 0.5s ease 0s normal forwards 1 fadein;
}
/* A short-lived note about the mouse buttons under the tooltip's text. */
.ch-tooltip .rh-mouse-hint {
    display: block;
    margin-top: 5px;
    padding-top: 4px;
    border-top: 1px solid rgba(255, 255, 255, 0.15);
    font-size: 10px;
    line-height: 1.3;
    color: #a8a8a8;
}
/* Delay tooltip using fadein */
@keyframes fadein {
    0% { opacity:0; }
    66% { opacity:0; }
    100% { opacity:0.9; }
}
@-webkit-keyframes fadein {
    0% { opacity:0; }
    66% { opacity:0; }
    100% { opacity:0.9; }
}

/* Heatmap buttons */
/* ################################################################### */

/* Regular buttons */
.hm-btn {
    box-sizing: border-box;
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background: #e6e6e6;
    color: #808080;
    padding: 0;
    border: 0;
    border-radius: 4px;
    margin: 0;
    text-decoration: none;
    user-select: none;
    appearance: none;
}
.hm-btn[hidden] {
    display: none;
}
.hm-today {
    grid-column: 1 / -1;
    justify-self: center;
}
/* Centered on the month captions, 97.5px below the calendar top (1px
   domain margin, seven 12px day rows, half of the 25px caption band),
   which is 96.5px below these controls. */
.rh-container .hm-new-cards {
    all: unset;
    box-sizing: border-box;
    position: absolute;
    top: 88px;
    left: 0;
    right: 0;
    display: block;
    width: 50px;
    height: 17px;
    margin: 0 auto;
    border: 1px solid rgba(128, 128, 128, 0.2);
    border-radius: 999px;
    background: rgba(180, 180, 180, 0.1);
    line-height: 1;
    text-align: center;
    cursor: pointer;
    user-select: none;
    overflow: hidden;
}
/* The switch text is set like a month caption. */
.cal-heatmap-container .graph-label,
.rh-container .hm-new-cards {
    font-family: inherit;
    font-size: 10px;
}
.night_mode .rh-container .hm-new-cards {
    background: rgba(0, 0, 0, 0.12);
}
.rh-container .hm-new-cards:hover,
.rh-container .hm-new-cards:active {
    transform: none;
    translate: none;
    box-shadow: none;
}
.rh-container .hm-new-cards::before {
    content: "";
    box-sizing: border-box;
    position: absolute;
    top: 2px;
    left: calc(100% - 13px);
    width: 11px;
    height: 11px;
    border-radius: 50%;
    background: rgba(128, 128, 128, 0.45);
    z-index: 1;
    transition: left 240ms ease;
}
.hm-new-cards > span {
    box-sizing: border-box;
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: clip-path 240ms ease;
    pointer-events: none;
}
/* 1px bottom padding sets the text on the captions' baseline. */
.hm-new-cards .hm-switch-review {
    padding: 0 14px 1px 2px;
    color: rgba(var(--rh-review-accent), 0.45);
    clip-path: inset(0 13px 0 0);
}
.hm-new-cards .hm-switch-new {
    padding: 0 2px 1px 14px;
    color: rgba(var(--rh-new-accent), 0.45);
    clip-path: inset(0 0 0 calc(100% - 2px));
}
.hm-new-cards[aria-checked="true"]::before {
    left: 2px;
}
.hm-new-cards[aria-checked="true"] .hm-switch-review {
    clip-path: inset(0 calc(100% - 2px) 0 0);
}
.hm-new-cards[aria-checked="true"] .hm-switch-new {
    clip-path: inset(0 0 0 13px);
}
.rh-container .hm-new-cards:hover::before {
    background: rgba(128, 128, 128, 0.65);
}
.rh-container .hm-new-cards:focus-visible {
    outline: 1px solid rgba(128, 128, 128, 0.5);
    outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
    .rh-container .hm-new-cards,
    .rh-container .hm-new-cards::before,
    .hm-new-cards > span {
        transition: none;
    }
}
.rh-new-card-stats,
.rh-container.rh-new-cards .rh-review-stats,
.rh-container.rh-new-cards .rh-reference-reminder {
    display: none;
}
.rh-container.rh-new-cards .rh-new-card-stats {
    display: block;
}
.rh-container.rh-both-stats .rh-review-stats,
.rh-container.rh-both-stats .rh-new-card-stats {
    display: block;
}

.hm-settings-row {
    grid-column: 1 / -1;
    display: flex;
    justify-content: center;
    gap: 8px;
}
#review-heatmap-palette {
    min-width: 22px;
    max-width: 22px;
    min-height: 22px;
    max-height: 22px;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 4px;
}
.hm-btn:hover {
    background: #bfbfbf;
    border: 0;
}
.hm-btn:active {
    background: #000;
}
.night_mode .hm-btn {
    background-color: #313d45;
}
.night_mode .hm-btn:hover {
    background-color: #374f5b;
}
.night_mode .hm-btn:active {
    background-color: #433376;
}


.hm-btn>img {
    display: block;
    height: 10px;
    width: 10px;
    /* A dragged icon reaches Anki as a dropped file to import. */
    -webkit-user-drag: none;
}

/* Heatmap activity type widget */
/* ################################################################### */
.hm-sel {
    display: inline-block;
    height: 100%;
    padding: 4px 8px;
    font-size: 80%;
    cursor: pointer;
    color: #808080;
    border-radius: 3px;
    user-select: none;
    border: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    background: url(qrc:/review_heatmap/icons/down.svg) 96% / 10% no-repeat #e6e6e6;
}
select.hm-sel:hover {
    background: url(qrc:/review_heatmap/icons/down.svg) 96% / 10% no-repeat #bfbfbf;
}
select.hm-sel:active, select.hm-sel:focus {
    background: url(qrc:/review_heatmap/icons/down.svg) 96% / 10% no-repeat #e6e6e6;
}

/* Heatmap links */
/* ################################################################### */

/* we use these instead of regular links to prevent bugs with page navigation,
   prevent the link color from changing on click, etc.*/

.linkspan {
     cursor:pointer;
     color:blue;
     text-decoration:underline;
}

.night_mode .linkspan {
    color: white;
}

/* Streak stats */
/* ################################################################### */

/* TODO: investigate why we had two copies of these */
.streak {margin-top: 0.5em;}
.streak-info {
    margin-left: 1em;
}
.sstats {
    font-weight: bold;
    color: #E6E6E6;
}






/* Color themes */
/* ################################################################### */


/* FORECAST RECT COLORS */
/*
- same for every theme
- reverse order because of negative value workaround
*/
.cal-heatmap-container .q1{fill: #525252}
.cal-heatmap-container .q2{fill: #616161}
.cal-heatmap-container .q3{fill: #707070}
.cal-heatmap-container .q4{fill: #7F7F7F}
.cal-heatmap-container .q5{fill: #8E8E8E}
.cal-heatmap-container .q6{fill: #9D9D9D}
.cal-heatmap-container .q7{fill: #ACACAC}
.cal-heatmap-container .q8{fill: #BBBBBB}
.cal-heatmap-container .q9{fill: #CACACA}
.cal-heatmap-container .q10{fill: #D9D9D9}

.night_mode .cal-heatmap-container .q1{fill: #5d5f5f}
.night_mode .cal-heatmap-container .q2{fill: #585a5a}
.night_mode .cal-heatmap-container .q3{fill: #535555}
.night_mode .cal-heatmap-container .q4{fill: #4e5050}
.night_mode .cal-heatmap-container .q5{fill: #494b4b}
.night_mode .cal-heatmap-container .q6{fill: #444646}
.night_mode .cal-heatmap-container .q7{fill: #3f4141}
.night_mode .cal-heatmap-container .q8{fill: #3a3c3c}
.night_mode .cal-heatmap-container .q9{fill: #353737}
.night_mode .cal-heatmap-container .q10{fill: #313232}

/* REVIEW HISTORY COLORS */
/*
- different between each theme
*/

/* Theme colors are shared with the metrics CLI via color_themes.json. */

/* Baseline palette: consistent meaning in both light and dark themes.
   q1\u2013q10 are forecasts/zero; empty cells have no activity class. */
.rh-container.rh-baseline .cal-heatmap-container .q11{fill: #fb8c00}
.rh-container.rh-baseline .cal-heatmap-container .q12{fill: #fff176}
.rh-container.rh-baseline .cal-heatmap-container .q13{fill: #1e6823}
.rh-container.rh-baseline .cal-heatmap-container .q14{fill: #378f36}
.rh-container.rh-baseline .cal-heatmap-container .q15{fill: #ffffff}
.rh-container.rh-baseline .cal-heatmap-container .q16{fill: #74ba58}
.rh-container.rh-baseline .cal-heatmap-container .q17{fill: #8cc665}
.rh-container.rh-baseline .cal-heatmap-container .q18{fill: #a4d06f}
.rh-container.rh-baseline .cal-heatmap-container .q19{fill: #bddb7a}
.rh-container.rh-baseline .cal-heatmap-container .q20{fill: #d6e685}

/* Keep white cells visible on a white page without masking date highlights. */
.rh-container.rh-baseline .cal-heatmap-container .graph-rect.q15:not(.highlight):not(.highlight-now){
    stroke: #909090;
    stroke-width: 0.5px;
}

.rh-heatmap-group {
    display: inline-block;
}
.rh-reference-reminder {
    box-sizing: border-box;
    display: grid;
    grid-template-columns: 24px minmax(0, 1fr) auto auto;
    align-items: center;
    gap: 8px;
    /* Let the heatmap set the group width; this card only fills it. */
    width: 0;
    min-width: 100%;
    margin: 6px auto;
    padding: 6px 10px;
    border: 1px solid rgba(0, 110, 170, 0.16);
    border-radius: 14px;
    background: rgba(0, 130, 210, 0.05);
    color: #5c636e;
    font-size: 12px;
    line-height: 1.5;
}
.night_mode .rh-reference-reminder {
    border-color: rgba(110, 210, 255, 0.09);
    background: rgba(80, 200, 255, 0.04);
    color: #bfc3cb;
}
.rh-reference-icon {
    place-self: center;
    font-size: 16px;
    line-height: 1;
}
.rh-reference-message {
    min-width: 0;
    text-align: left;
}
.rh-container .rh-reference-reminder > button {
    all: unset;
    box-sizing: border-box;
    appearance: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 5px 9px;
    border: 1px solid rgba(60, 70, 85, 0.12);
    border-radius: 999px;
    background: rgba(60, 70, 85, 0.06);
    color: inherit;
    font: inherit;
    line-height: 1.3;
    text-align: center;
    white-space: nowrap;
    cursor: pointer;
}
.rh-container .rh-reference-reminder > button:hover {
    background: rgba(60, 70, 85, 0.11);
    border-color: rgba(60, 70, 85, 0.2);
}
.rh-container .rh-reference-reminder > button:focus-visible {
    outline: 1px solid rgba(60, 70, 85, 0.6);
    outline-offset: 2px;
}
.night_mode .rh-container .rh-reference-reminder > button {
    border-color: rgba(190, 196, 207, 0.04);
    background: rgba(190, 196, 207, 0.045);
}
.night_mode .rh-container .rh-reference-reminder > button:hover {
    background: rgba(190, 196, 207, 0.09);
    border-color: rgba(190, 196, 207, 0.08);
}
.night_mode .rh-container .rh-reference-reminder > button:focus-visible {
    outline-color: rgba(190, 196, 207, 0.65);
}

/* Platform-specific adjustments / workarounds */
/* ################################################################### */
`;var I={lime:["#d6e685","#bddb7a","#a4d06f","#8cc665","#74ba58","#5cae4c","#44a340","#378f36","#2a7b2c","#1e6823"],olive:["#dae289","#bbd179","#9cc069","#8ab45d","#78a851","#669d45","#648b3f","#637939","#4f6e30","#3b6427"],ice:["#a8d5f6","#95c8f3","#82bbf0","#70afee","#5da2eb","#4a95e8","#3889e6","#257ce3","#126fe0","#0063de"],magenta:["#fde0dd","#fcc5c0","#fa9fb5","#f768a1","#ea4e9c","#dd3497","#ae017e","#7a0177","#610070","#49006a"],flame:["#ffeda0","#fed976","#feb24c","#fd8d3c","#fc6d33","#fc4e2a","#e31a1c","#d00d21","#bd0026","#800026"]};function W(e){let t=(I[e]||I.lime)[4];return[1,3,5].map(n=>parseInt(t.slice(n,n+2),16)).join(", ")}function ee(){return Object.entries(I).map(([e,t])=>[!1,!0].map(n=>{let r=`${n?".night_mode ":""}.rh-theme-${e}`;return(n?[...t].reverse():t).map((s,i)=>{let a=i+11,l=`,${n?".night_mode ":""}.rh-container .streak.rh-theme-${e} .rh-col${a}`;return`${r} .cal-heatmap-container .q${a}{fill:${s}}
${r} .rh-col${a}${l}{color:${s}}`}).join(`
`)}).join(`
`)).join(`
`)}var f=window.d3,N=function(){"use strict";var e=this;this.allowedDataType=["json","csv","tsv","txt"],this.options={itemSelector:"#cal-heatmap",paintOnLoad:!0,range:12,cellSize:10,cellPadding:2,cellRadius:0,domainGutter:2,domainMargin:[0,0,0,0],domain:"hour",subDomain:"min",colLimit:null,rowLimit:null,weekStartOnMonday:!0,dayLabel:!1,start:new Date,minDate:null,maxDate:null,today:new Date,data:"",dataType:this.allowedDataType[0],dataPostPayload:null,dataRequestHeaders:null,considerMissingDataAsZero:!1,loadOnInit:!0,verticalOrientation:!1,domainDynamicDimension:!0,label:{position:"bottom",align:"center",offset:{x:0,y:0},rotate:null,width:100,height:null},legend:[10,20,30,40],displayLegend:!0,legendCellSize:10,legendCellPadding:2,legendMargin:[0,0,0,0],legendVerticalPosition:"bottom",legendHorizontalPosition:"left",legendOrientation:"horizontal",legendColors:null,highlight:[],itemName:["item","items"],domainLabelFormat:null,subDomainTitleFormat:{empty:"{date}",filled:"{count} {name} {connector} {date}"},subDomainDateFormat:null,subDomainTextFormat:null,legendTitleFormat:{lower:"less than {min} {name}",inner:"between {down} and {up} {name}",upper:"more than {max} {name}"},animationDuration:500,nextSelector:!1,previousSelector:!1,itemNamespace:"cal-heatmap",tooltip:!1,onClick:null,afterLoad:null,afterLoadNextDomain:null,afterLoadPreviousDomain:null,onComplete:null,afterLoadData:function(i){return i},afterUpdate:null,onMaxDomainReached:null,onMinDomainReached:null},this._domainType={min:{name:"minute",level:10,maxItemNumber:60,defaultRowNumber:10,defaultColumnNumber:6,row:function(i){return e.getSubDomainRowNumber(i)},column:function(i){return e.getSubDomainColumnNumber(i)},position:{x:function(i){return Math.floor(i.getMinutes()/e._domainType.min.row(i))},y:function(i){return i.getMinutes()%e._domainType.min.row(i)}},format:{date:"%H:%M, %A %B %-e, %Y",legend:"",connector:"at"},extractUnit:function(i){return new Date(i.getFullYear(),i.getMonth(),i.getDate(),i.getHours(),i.getMinutes()).getTime()}},hour:{name:"hour",level:20,maxItemNumber:function(i){switch(e.options.domain){case"day":return 24;case"week":return 24*7;case"month":return 24*(e.options.domainDynamicDimension?e.getDayCountInMonth(i):31)}},defaultRowNumber:6,defaultColumnNumber:function(i){switch(e.options.domain){case"day":return 4;case"week":return 28;case"month":return e.options.domainDynamicDimension?e.getDayCountInMonth(i):31}},row:function(i){return e.getSubDomainRowNumber(i)},column:function(i){return e.getSubDomainColumnNumber(i)},position:{x:function(i){return e.options.domain==="month"?e.options.colLimit>0||e.options.rowLimit>0?Math.floor((i.getHours()+(i.getDate()-1)*24)/e._domainType.hour.row(i)):Math.floor(i.getHours()/e._domainType.hour.row(i))+(i.getDate()-1)*4:e.options.domain==="week"?e.options.colLimit>0||e.options.rowLimit>0?Math.floor((i.getHours()+e.getWeekDay(i)*24)/e._domainType.hour.row(i)):Math.floor(i.getHours()/e._domainType.hour.row(i))+e.getWeekDay(i)*4:Math.floor(i.getHours()/e._domainType.hour.row(i))},y:function(i){var a=i.getHours();if(e.options.colLimit>0||e.options.rowLimit>0)switch(e.options.domain){case"month":a+=(i.getDate()-1)*24;break;case"week":a+=e.getWeekDay(i)*24;break}return Math.floor(a%e._domainType.hour.row(i))}},format:{date:"%Hh, %A %B %-e, %Y",legend:"%H:00",connector:"at"},extractUnit:function(i){return new Date(i.getFullYear(),i.getMonth(),i.getDate(),i.getHours()).getTime()}},day:{name:"day",level:30,maxItemNumber:function(i){switch(e.options.domain){case"week":return 7;case"month":return e.options.domainDynamicDimension?e.getDayCountInMonth(i):31;case"year":return e.options.domainDynamicDimension?e.getDayCountInYear(i):366}},defaultColumnNumber:function(i){switch(i=new Date(i),e.options.domain){case"week":return 1;case"month":return e.options.domainDynamicDimension&&!e.options.verticalOrientation?e.getWeekNumber(new Date(i.getFullYear(),i.getMonth()+1,0))-e.getWeekNumber(i)+1:6;case"year":return e.options.domainDynamicDimension?e.getWeekNumber(new Date(i.getFullYear(),11,31))-e.getWeekNumber(new Date(i.getFullYear(),0))+1:54}},defaultRowNumber:7,row:function(i){return e.getSubDomainRowNumber(i)},column:function(i){return e.getSubDomainColumnNumber(i)},position:{x:function(i){switch(e.options.domain){case"week":return Math.floor(e.getWeekDay(i)/e._domainType.day.row(i));case"month":return e.options.colLimit>0||e.options.rowLimit>0?Math.floor((i.getDate()-1)/e._domainType.day.row(i)):e.getWeekNumber(i)-e.getWeekNumber(new Date(i.getFullYear(),i.getMonth()));case"year":return e.options.colLimit>0||e.options.rowLimit>0?Math.floor((e.getDayOfYear(i)-1)/e._domainType.day.row(i)):e.getWeekNumber(i)}},y:function(i){var a=e.getWeekDay(i);if(e.options.colLimit>0||e.options.rowLimit>0)switch(e.options.domain){case"year":a=e.getDayOfYear(i)-1;break;case"week":a=e.getWeekDay(i);break;case"month":a=i.getDate()-1;break}return Math.floor(a%e._domainType.day.row(i))}},format:{date:"%A %B %-e, %Y",legend:"%e %b",connector:"on"},extractUnit:function(i){return new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime()}},week:{name:"week",level:40,maxItemNumber:54,defaultColumnNumber:function(i){switch(i=new Date(i),e.options.domain){case"year":return e._domainType.week.maxItemNumber;case"month":return e.options.domainDynamicDimension?e.getWeekNumber(new Date(i.getFullYear(),i.getMonth()+1,0))-e.getWeekNumber(i):5}},defaultRowNumber:1,row:function(i){return e.getSubDomainRowNumber(i)},column:function(i){return e.getSubDomainColumnNumber(i)},position:{x:function(i){switch(e.options.domain){case"year":return Math.floor(e.getWeekNumber(i)/e._domainType.week.row(i));case"month":return Math.floor(e.getMonthWeekNumber(i)/e._domainType.week.row(i))}},y:function(i){return e.getWeekNumber(i)%e._domainType.week.row(i)}},format:{date:"%B Week #%W",legend:"%B Week #%W",connector:"in"},extractUnit:function(i){var a=new Date(i.getFullYear(),i.getMonth(),i.getDate()),l=a.getDay()-(e.options.weekStartOnMonday?1:0);return l<0&&(l=6),a.setDate(a.getDate()-l),a.getTime()}},month:{name:"month",level:50,maxItemNumber:12,defaultColumnNumber:12,defaultRowNumber:1,row:function(){return e.getSubDomainRowNumber()},column:function(){return e.getSubDomainColumnNumber()},position:{x:function(i){return Math.floor(i.getMonth()/e._domainType.month.row(i))},y:function(i){return i.getMonth()%e._domainType.month.row(i)}},format:{date:"%B %Y",legend:"%B",connector:"in"},extractUnit:function(i){return new Date(i.getFullYear(),i.getMonth()).getTime()}},year:{name:"year",level:60,row:function(){return e.options.rowLimit||1},column:function(){return e.options.colLimit||1},position:{x:function(){return 1},y:function(){return 1}},format:{date:"%Y",legend:"%Y",connector:"in"},extractUnit:function(i){return new Date(i.getFullYear()).getTime()}}};for(var t in this._domainType)if(this._domainType.hasOwnProperty(t)){var n=this._domainType[t];this._domainType["x_"+t]={name:"x_"+t,level:n.type,maxItemNumber:n.maxItemNumber,defaultRowNumber:n.defaultRowNumber,defaultColumnNumber:n.defaultColumnNumber,row:n.column,column:n.row,position:{x:n.position.y,y:n.position.x},format:n.format,extractUnit:n.extractUnit}}this.lastInsertedSvg=null,this._completed=!1,this._domains=f.map(),this.graphDim={width:0,height:0},this.legendDim={width:0,height:0},this.NAVIGATE_LEFT=1,this.NAVIGATE_RIGHT=2,this.RESET_ALL_ON_UPDATE=0,this.RESET_SINGLE_ON_UPDATE=1,this.APPEND_ON_UPDATE=2,this.DEFAULT_LEGEND_MARGIN=10,this.root=null,this.tooltip=null,this._maxDomainReached=!1,this._minDomainReached=!1,this.domainPosition=new T,this.Legend=null,this.legendScale=null,this.DSTDomain=[],this._init=function(){return e.getDomain(e.options.start).map(function(i){return i.getTime()}).map(function(i){e._domains.set(i,e.getSubDomain(i).map(function(a){return{t:e._domainType[e.options.subDomain].extractUnit(a),v:null}}))}),e.root=f.select(e.options.itemSelector).append("svg").attr("class","cal-heatmap-container"),e.tooltip=f.select(e.options.itemSelector).attr("style",function(){var i=f.select(e.options.itemSelector).attr("style");return(i!==null?i:"")+"position:relative;"}).append("div").attr("class","ch-tooltip"),e.root.attr("x",0).attr("y",0).append("svg").attr("class","graph"),e.Legend=new C(e),e.options.paintOnLoad&&r(),!0};function r(){e.verticalDomainLabel=e.options.label.position==="top"||e.options.label.position==="bottom",e.domainVerticalLabelHeight=e.options.label.height===null?Math.max(25,e.options.cellSize*2):e.options.label.height,e.domainHorizontalLabelWidth=0,e.options.domainLabelFormat===""&&e.options.label.height===null&&(e.domainVerticalLabelHeight=0),e.verticalDomainLabel||(e.domainVerticalLabelHeight=0,e.domainHorizontalLabelWidth=e.options.label.width),e.paint(),e.options.nextSelector!==!1&&f.select(e.options.nextSelector).on("click."+e.options.itemNamespace,function(){return f.event.preventDefault(),e.loadNextDomain(1)}),e.options.previousSelector!==!1&&f.select(e.options.previousSelector).on("click."+e.options.itemNamespace,function(){return f.event.preventDefault(),e.loadPreviousDomain(1)}),e.Legend.redraw(e.graphDim.width-e.options.domainGutter-e.options.cellPadding),e.afterLoad();var i=e.getDomainKeys();e.options.loadOnInit?e.getDatas(e.options.data,new Date(i[0]),e.getSubDomain(i[i.length-1]).pop(),function(){e.fill(),e.onComplete()}):e.onComplete(),e.checkIfMinDomainIsReached(i[0]),e.checkIfMaxDomainIsReached(e.getNextDomain().getTime())}function o(i,a){var l=e.options.cellSize*e._domainType[e.options.subDomain].column(i)+e.options.cellPadding*e._domainType[e.options.subDomain].column(i);return arguments.length===2&&a===!0?l+=e.domainHorizontalLabelWidth+e.options.domainGutter+e.options.domainMargin[1]+e.options.domainMargin[3]:l}function s(i,a){var l=e.options.cellSize*e._domainType[e.options.subDomain].row(i)+e.options.cellPadding*e._domainType[e.options.subDomain].row(i);return arguments.length===2&&a===!0&&(l+=e.options.domainGutter+e.domainVerticalLabelHeight+e.options.domainMargin[0]+e.options.domainMargin[2]),l}this.paint=function(i){var a=e.options;arguments.length===0&&(i=!1);var l=e.root.select(".graph").selectAll(".graph-domain").data(function(){var u=e.getDomainKeys();return i===e.NAVIGATE_LEFT?u.reverse():u},function(u){return u}),h=0,p=0;if(a.dayLabel&&a.domain==="month"&&a.subDomain==="day"){var m=["monday","tuesday","wednesday","thursday","friday","saturday"];a.weekStartOnMonday?m.push("sunday"):m.shif("sunday");var d=m.map(function(u){return e.formatDate(f.time[u](new Date),"%a").charAt(0)});this.root.selectAll(".day-name").remove();var w=this.root.append("svg").attr("class","day-name").attr("x",0).attr("y",0),c=w.selectAll("g").data(d).enter().append("g");c.append("rect").attr("class","day-name-rect").attr("width",a.cellSize).attr("height",a.cellSize).attr("x",0).attr("y",function(u,g){return g*a.cellSize+g*a.cellPadding}),c.append("text").attr("class","day-name-text").attr("dominant-baseline","central").attr("x",0).attr("y",function(u,g){return g*a.cellSize+g*a.cellPadding+a.cellSize/2}).text(function(u){return u})}var y=l.enter().append("svg").attr("width",function(u){return o(u,!0)}).attr("height",function(u){return s(u,!0)}).attr("x",function(u){return a.verticalOrientation?(e.graphDim.width=Math.max(e.graphDim.width,o(u,!0)),0):x(u,e.graphDim,"width",o(u,!0))}).attr("y",function(u){return a.verticalOrientation?x(u,e.graphDim,"height",s(u,!0)):(e.graphDim.height=Math.max(e.graphDim.height,s(u,!0)),0)}).attr("class",function(u){var g="graph-domain",b=new Date(u);switch(a.domain){case"hour":g+=" h_"+b.getHours();case"day":g+=" d_"+b.getDate()+" dy_"+b.getDay();case"week":g+=" w_"+e.getWeekNumber(b);case"month":g+=" m_"+(b.getMonth()+1);case"year":g+=" y_"+b.getFullYear()}return g});e.lastInsertedSvg=y;function x(u,g,b,L){var v=0;switch(i){case!1:return v=g[b],g[b]+=L,e.domainPosition.setPosition(u,v),v;case e.NAVIGATE_RIGHT:v=g[b],e.domainPosition.setPosition(u,v);var Z=e.domainPosition.getPositionFromIndex(1);return e.domainPosition.shiftRightBy(Z),g[b]+=L-Z,v;case e.NAVIGATE_LEFT:return v=-L,h=-v,p=g[b]-e.domainPosition.getLast(),e.domainPosition.setPosition(u,v),e.domainPosition.shiftLeftBy(h),v}}y.append("rect").attr("width",function(u){return o(u,!0)-a.domainGutter-a.cellPadding}).attr("height",function(u){return s(u,!0)-a.domainGutter-a.cellPadding}).attr("class","domain-background");var E=y.append("svg").attr("x",function(){return a.label.position==="left"?e.domainHorizontalLabelWidth+a.domainMargin[3]:a.domainMargin[3]}).attr("y",function(){return a.label.position==="top"?e.domainVerticalLabelHeight+a.domainMargin[0]:a.domainMargin[0]}).attr("class","graph-subdomain-group"),_=E.selectAll("g").data(function(u){return e._domains.get(u)}).enter().append("g");_.append("rect").attr("class",function(u){return"graph-rect"+e.getHighlightClassName(u.t)+(a.onClick!==null?" hover_cursor":"")}).attr("width",a.cellSize).attr("height",a.cellSize).attr("x",function(u){return e.positionSubDomainX(u.t)}).attr("y",function(u){return e.positionSubDomainY(u.t)}).on("click",function(u){if(a.onClick!==null)return e.onClick(new Date(u.t),u.v)}).call(function(u){a.cellRadius>0&&u.attr("rx",a.cellRadius).attr("ry",a.cellRadius),e.legendScale!==null&&a.legendColors!==null&&a.legendColors.hasOwnProperty("base")&&u.attr("fill",a.legendColors.base),a.tooltip&&(u.on("mouseover",function(g){var b=this.parentNode.parentNode;e.tooltip.html(e.getSubDomainTitle(g)).attr("style","display: block;");var L=e.positionSubDomainX(g.t)-e.tooltip[0][0].offsetWidth/2+a.cellSize/2,v=e.positionSubDomainY(g.t)-e.tooltip[0][0].offsetHeight-a.cellSize/2;L+=parseInt(b.getAttribute("x"),10),v+=parseInt(b.getAttribute("y"),10),L+=parseInt(e.root.select(".graph").attr("x"),10),v+=parseInt(e.root.select(".graph").attr("y"),10),L+=parseInt(b.parentNode.getAttribute("x"),10),v+=parseInt(b.parentNode.getAttribute("y"),10),e.tooltip.attr("style","display: block; left: "+L+"px; top: "+v+"px;")}),u.on("mouseout",function(){e.tooltip.attr("style","display:none").html("")}))}),a.tooltip||_.append("title").text(function(u){return e.formatDate(new Date(u.t),a.subDomainDateFormat)}),a.domainLabelFormat!==""&&y.append("text").attr("class","graph-label").attr("y",function(u){var g=a.domainMargin[0];switch(a.label.position){case"top":g+=e.domainVerticalLabelHeight/2;break;case"bottom":g+=s(u)+e.domainVerticalLabelHeight/2}return g+a.label.offset.y*(a.label.rotate==="right"&&a.label.position==="right"||a.label.rotate==="left"&&a.label.position==="left"?-1:1)}).attr("x",function(u){var g=a.domainMargin[3];switch(a.label.position){case"right":g+=o(u);break;case"bottom":case"top":g+=o(u)/2}return a.label.align==="right"?g+e.domainHorizontalLabelWidth-a.label.offset.x*(a.label.rotate==="right"?-1:1):g+a.label.offset.x}).attr("text-anchor",function(){switch(a.label.align){case"start":case"left":return"start";case"end":case"right":return"end";default:return"middle"}}).attr("dominant-baseline",function(){return e.verticalDomainLabel?"middle":"top"}).text(function(u){return e.formatDate(new Date(u),a.domainLabelFormat)}).call(Y);function Y(u){switch(a.label.rotate){case"right":u.attr("transform",function(g){var b="rotate(90), ";switch(a.label.position){case"right":b+="translate(-"+o(g)+" , -"+o(g)+")";break;case"left":b+="translate(0, -"+e.domainHorizontalLabelWidth+")";break}return b});break;case"left":u.attr("transform",function(g){var b="rotate(270), ";switch(a.label.position){case"right":b+="translate(-"+(o(g)+e.domainHorizontalLabelWidth)+" , "+o(g)+")";break;case"left":b+="translate(-"+e.domainHorizontalLabelWidth+" , "+e.domainHorizontalLabelWidth+")";break}return b});break}}a.subDomainTextFormat!==null&&_.append("text").attr("class",function(u){return"subdomain-text"+e.getHighlightClassName(u.t)}).attr("x",function(u){return e.positionSubDomainX(u.t)+a.cellSize/2}).attr("y",function(u){return e.positionSubDomainY(u.t)+a.cellSize/2}).attr("text-anchor","middle").attr("dominant-baseline","central").text(function(u){return e.formatDate(new Date(u.t),a.subDomainTextFormat)}),i!==!1&&l.transition().duration(a.animationDuration).attr("x",function(u){return a.verticalOrientation?0:e.domainPosition.getPosition(u)}).attr("y",function(u){return a.verticalOrientation?e.domainPosition.getPosition(u):0});var ce=e.graphDim.width,ue=e.graphDim.height;a.verticalOrientation?e.graphDim.height+=h-p:e.graphDim.width+=h-p,l.exit().classed("graph-domain",!1).transition().duration(a.animationDuration).attr("x",function(u){if(a.verticalOrientation)return 0;switch(i){case e.NAVIGATE_LEFT:return Math.min(e.graphDim.width,ce);case e.NAVIGATE_RIGHT:return-o(u,!0)}}).attr("y",function(u){if(a.verticalOrientation)switch(i){case e.NAVIGATE_LEFT:return Math.min(e.graphDim.height,ue);case e.NAVIGATE_RIGHT:return-s(u,!0)}else return 0}).remove(),e.resize()}};N.prototype={init:function(e){"use strict";var t=this,n=t.options=te(t.options,e);if(a(),s(n.itemSelector,!1,"itemSelector"),t.allowedDataType.indexOf(n.dataType)===-1)throw new Error("The data type '"+n.dataType+"' is not valid data type");if(f.select(n.itemSelector)[0][0]===null)throw new Error("The node '"+n.itemSelector+"' specified in itemSelector does not exist");try{s(n.nextSelector,!0,"nextSelector"),s(n.previousSelector,!0,"previousSelector")}catch(c){return console.log(c.message),!1}e.hasOwnProperty("subDomain")||(this.options.subDomain=i(e.domain)),(typeof n.itemNamespace!="string"||n.itemNamespace==="")&&(console.log("itemNamespace can not be empty, falling back to cal-heatmap"),n.itemNamespace="cal-heatmap");var r=["data","onComplete","onClick","afterLoad","afterLoadData","afterLoadPreviousDomain","afterLoadNextDomain","afterUpdate"];for(var o in r)e.hasOwnProperty(r[o])&&(n[r[o]]=e[r[o]]);n.subDomainDateFormat=typeof n.subDomainDateFormat=="string"||typeof n.subDomainDateFormat=="function"?n.subDomainDateFormat:this._domainType[n.subDomain].format.date,n.domainLabelFormat=typeof n.domainLabelFormat=="string"||typeof n.domainLabelFormat=="function"?n.domainLabelFormat:this._domainType[n.domain].format.legend,n.subDomainTextFormat=typeof n.subDomainTextFormat=="string"&&n.subDomainTextFormat!==""||typeof n.subDomainTextFormat=="function"?n.subDomainTextFormat:null,n.domainMargin=p(n.domainMargin),n.legendMargin=p(n.legendMargin),n.highlight=t.expandDateSetting(n.highlight),n.itemName=m(n.itemName),n.colLimit=d(n.colLimit),n.rowLimit=w(n.rowLimit),e.hasOwnProperty("legendMargin")||h(),l();function s(c,y,x){if((y&&c===!1||c instanceof Element||typeof c=="string")&&c!=="")return!0;throw new Error("The "+x+" is not valid")}function i(c){switch(c){case"year":return"month";case"month":return"day";case"week":return"day";case"day":return"hour";default:return"min"}}function a(){if(!t._domainType.hasOwnProperty(n.domain)||n.domain==="min"||n.domain.substring(0,2)==="x_")throw new Error("The domain '"+n.domain+"' is not valid");if(!t._domainType.hasOwnProperty(n.subDomain)||n.subDomain==="year")throw new Error("The subDomain '"+n.subDomain+"' is not valid");if(t._domainType[n.domain].level<=t._domainType[n.subDomain].level)throw new Error("'"+n.subDomain+"' is not a valid subDomain to '"+n.domain+"'");return!0}function l(){if(!e.hasOwnProperty("label")||e.hasOwnProperty("label")&&!e.label.hasOwnProperty("align")){switch(n.label.position){case"left":n.label.align="right";break;case"right":n.label.align="left";break;default:n.label.align="center"}n.label.rotate==="left"?n.label.align="right":n.label.rotate==="right"&&(n.label.align="left")}(!e.hasOwnProperty("label")||e.hasOwnProperty("label")&&!e.label.hasOwnProperty("offset"))&&(n.label.position==="left"||n.label.position==="right")&&(n.label.offset={x:10,y:15})}function h(){switch(n.legendVerticalPosition){case"top":n.legendMargin[2]=t.DEFAULT_LEGEND_MARGIN;break;case"bottom":n.legendMargin[0]=t.DEFAULT_LEGEND_MARGIN;break;case"middle":case"center":n.legendMargin[n.legendHorizontalPosition==="right"?3:1]=t.DEFAULT_LEGEND_MARGIN}}function p(c){switch(typeof c=="number"&&(c=[c]),Array.isArray(c)||(console.log("Margin only takes an integer or an array of integers"),c=[0]),c.length){case 1:return[c[0],c[0],c[0],c[0]];case 2:return[c[0],c[1],c[0],c[1]];case 3:return[c[0],c[1],c[2],c[1]];case 4:return c;default:return c.slice(0,4)}}function m(c){return typeof c=="string"?[c,c+(c!==""?"s":"")]:Array.isArray(c)?c.length===1?[c[0],c[0]+"s"]:c.length>2?c.slice(0,2):c:["item","items"]}function d(c){return c>0?c:null}function w(c){return c>0&&n.colLimit>0?(console.log("colLimit and rowLimit are mutually exclusive, rowLimit will be ignored"),null):c>0?c:null}return this._init()},expandDateSetting:function(e){"use strict";return Array.isArray(e)||(e=[e]),e.map(function(t){return t==="now"?new Date:t instanceof Date?t:!1}).filter(function(t){return t!==!1})},fill:function(e){"use strict";var t=this,n=t.options;arguments.length===0&&(e=t.root.selectAll(".graph-domain"));var r=e.selectAll("svg").selectAll("g").data(function(i){return t._domains.get(i)});function o(i){if(t.legendScale===null)return!1;i.attr("fill",function(a){return a.v===null&&n.hasOwnProperty("considerMissingDataAsZero")&&!n.considerMissingDataAsZero&&n.legendColors.hasOwnProperty("base")?n.legendColors.base:n.legendColors!==null&&n.legendColors.hasOwnProperty("empty")&&(a.v===0||a.v===null&&n.hasOwnProperty("considerMissingDataAsZero")&&n.considerMissingDataAsZero)?n.legendColors.empty:a.v<0&&n.legend[0]>0&&n.legendColors!==null&&n.legendColors.hasOwnProperty("overflow")?n.legendColors.overflow:t.legendScale(Math.min(a.v,n.legend[n.legend.length-1]))})}r.transition().duration(n.animationDuration).select("rect").attr("class",function(i){var a=t.getHighlightClassName(i.t).trim().split(" "),l=t.dateIsLessThan(i.t,new Date),h=t.dateIsEqual(i.t,new Date);return(t.legendScale===null||i.v===null&&n.hasOwnProperty("considerMissingDataAsZero")&&!n.considerMissingDataAsZero&&!n.legendColors.hasOwnProperty("base"))&&a.push("graph-rect"),h?a.push("now"):l||a.push("future"),i.v!==null?a.push(t.Legend.getClass(i.v,t.legendScale===null)):n.considerMissingDataAsZero&&l&&a.push(t.Legend.getClass(0,t.legendScale===null)),n.onClick!==null&&a.push("hover_cursor"),a.join(" ")}).call(o),r.transition().duration(n.animationDuration).select("title").text(function(i){return t.getSubDomainTitle(i)});function s(i){typeof n.subDomainTextFormat=="function"&&i.text(function(a){return n.subDomainTextFormat(a.t,a.v)})}r.transition().duration(n.animationDuration).select("text").attr("class",function(i){return"subdomain-text"+t.getHighlightClassName(i.t)}).call(s)},formatStringWithObject:function(e,t){"use strict";for(var n in t)if(t.hasOwnProperty(n)){var r=new RegExp("\\{"+n+"\\}","gi");e=e.replace(r,t[n])}return e},triggerEvent:function(e,t,n){"use strict";return arguments.length===3&&n||this.options[e]===null?!0:typeof this.options[e]=="function"?(typeof t=="function"&&(t=t()),this.options[e].apply(this,t)):(console.log("Provided callback for "+e+" is not a function."),!1)},onClick:function(e,t){"use strict";return this.triggerEvent("onClick",[e,t])},afterLoad:function(){"use strict";return this.triggerEvent("afterLoad")},onComplete:function(){"use strict";var e=this.triggerEvent("onComplete",[],this._completed);return this._completed=!0,e},afterLoadPreviousDomain:function(e){"use strict";var t=this;return this.triggerEvent("afterLoadPreviousDomain",function(){var n=t.getSubDomain(e);return[n.shift(),n.pop()]})},afterLoadNextDomain:function(e){"use strict";var t=this;return this.triggerEvent("afterLoadNextDomain",function(){var n=t.getSubDomain(e);return[n.shift(),n.pop()]})},onMinDomainReached:function(e){"use strict";return this._minDomainReached=e,this.triggerEvent("onMinDomainReached",[e])},onMaxDomainReached:function(e){"use strict";return this._maxDomainReached=e,this.triggerEvent("onMaxDomainReached",[e])},checkIfMinDomainIsReached:function(e,t){"use strict";this.minDomainIsReached(e)&&this.onMinDomainReached(!0),arguments.length===2&&this._maxDomainReached&&!this.maxDomainIsReached(t)&&this.onMaxDomainReached(!1)},checkIfMaxDomainIsReached:function(e,t){"use strict";this.maxDomainIsReached(e)&&this.onMaxDomainReached(!0),arguments.length===2&&this._minDomainReached&&!this.minDomainIsReached(t)&&this.onMinDomainReached(!1)},afterUpdate:function(){"use strict";return this.triggerEvent("afterUpdate")},formatNumber:f.format(",g"),formatDate:function(e,t){"use strict";if(arguments.length<2&&(t="title"),typeof t=="function")return t(e);var n=f.time.format(t);return n(e)},getSubDomainTitle:function(e){"use strict";if(e.v===null&&!this.options.considerMissingDataAsZero){var t={date:this.formatDate(new Date(e.t),this.options.subDomainDateFormat)};return typeof this.options.subDomainTitleFormat=="function"?this.options.subDomainTitleFormat(!0,t,e):this.formatStringWithObject(this.options.subDomainTitleFormat.empty,t)}else{var n=e.v;n===null&&this.options.considerMissingDataAsZero&&(n=0);var r={count:this.formatNumber(n),name:this.options.itemName[n!==1?1:0],connector:this._domainType[this.options.subDomain].format.connector,date:this.formatDate(new Date(e.t),this.options.subDomainDateFormat)};return typeof this.options.subDomainTitleFormat=="function"?this.options.subDomainTitleFormat(!1,r,e):this.formatStringWithObject(this.options.subDomainTitleFormat.filled,r)}},loadNextDomain:function(e){"use strict";if(this._maxDomainReached||e===0)return!1;var t=this.loadNewDomains(this.NAVIGATE_RIGHT,this.getDomain(this.getNextDomain(),e));return this.afterLoadNextDomain(t.end),this.checkIfMaxDomainIsReached(this.getNextDomain().getTime(),t.start),!0},loadPreviousDomain:function(e){"use strict";if(this._minDomainReached||e===0)return!1;var t=this.loadNewDomains(this.NAVIGATE_LEFT,this.getDomain(this.getDomainKeys()[0],-e).reverse());return this.afterLoadPreviousDomain(t.start),this.checkIfMinDomainIsReached(t.start,t.end),!0},loadNewDomains:function(e,t){"use strict";var n=this,r=e===this.NAVIGATE_LEFT,o=-1,s=t.length,i=this.getDomainKeys();function a(l){return{t:n._domainType[n.options.subDomain].extractUnit(l),v:null}}for(;++o<s;){if(r&&this.minDomainIsReached(t[o])){t=t.slice(0,o+1);break}if(!r&&this.maxDomainIsReached(t[o])){t=t.slice(0,o);break}}for(t=t.slice(-this.options.range),o=0,s=t.length;o<s;o++)this._domains.set(t[o].getTime(),this.getSubDomain(t[o]).map(a)),this._domains.remove(r?i.pop():i.shift());return i=this.getDomainKeys(),r&&(t=t.reverse()),this.paint(e),this.getDatas(this.options.data,t[0],this.getSubDomain(t[t.length-1]).pop(),function(){n.fill(n.lastInsertedSvg)}),{start:t[r?0:1],end:i[i.length-1]}},maxDomainIsReached:function(e){"use strict";return this.options.maxDate!==null&&this.options.maxDate.getTime()<e},minDomainIsReached:function(e){"use strict";return this.options.minDate!==null&&this.options.minDate.getTime()>=e},getDomainKeys:function(){"use strict";return this._domains.keys().map(function(e){return parseInt(e,10)}).sort(function(e,t){return e-t})},positionSubDomainX:function(e){"use strict";var t=this._domainType[this.options.subDomain].position.x(new Date(e));return t*this.options.cellSize+t*this.options.cellPadding},positionSubDomainY:function(e){"use strict";var t=this._domainType[this.options.subDomain].position.y(new Date(e));return t*this.options.cellSize+t*this.options.cellPadding},getSubDomainColumnNumber:function(e){"use strict";if(this.options.rowLimit>0){var t=this._domainType[this.options.subDomain].maxItemNumber;return typeof t=="function"&&(t=t(e)),Math.ceil(t/this.options.rowLimit)}var n=this._domainType[this.options.subDomain].defaultColumnNumber;return typeof n=="function"&&(n=n(e)),this.options.colLimit||n},getSubDomainRowNumber:function(e){"use strict";if(this.options.colLimit>0){var t=this._domainType[this.options.subDomain].maxItemNumber;return typeof t=="function"&&(t=t(e)),Math.ceil(t/this.options.colLimit)}var n=this._domainType[this.options.subDomain].defaultRowNumber;return typeof n=="function"&&(n=n(e)),this.options.rowLimit||n},getHighlightClassName:function(e){"use strict";if(e=new Date(e),this.options.highlight.length>0){for(var t in this.options.highlight)if(this.dateIsEqual(this.options.highlight[t],e))return this.isNow(this.options.highlight[t])?" highlight-now":" highlight"}return""},isNow:function(e){"use strict";return this.dateIsEqual(e,this.options.today)},dateIsEqual:function(e,t){"use strict";switch(e instanceof Date||(e=new Date(e)),t instanceof Date||(t=new Date(t)),this.options.subDomain){case"x_min":case"min":return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate()&&e.getHours()===t.getHours()&&e.getMinutes()===t.getMinutes();case"x_hour":case"hour":return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate()&&e.getHours()===t.getHours();case"x_day":case"day":return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();case"x_week":case"week":return e.getFullYear()===t.getFullYear()&&this.getWeekNumber(e)===this.getWeekNumber(t);case"x_month":case"month":return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth();default:return!1}},dateIsLessThan:function(e,t){"use strict";e instanceof Date||(e=new Date(e)),t instanceof Date||(t=new Date(t));function n(r,o){switch(o){case"x_min":case"min":return new Date(r.getFullYear(),r.getMonth(),r.getDate(),r.getHours(),r.getMinutes()).getTime();case"x_hour":case"hour":return new Date(r.getFullYear(),r.getMonth(),r.getDate(),r.getHours()).getTime();case"x_day":case"day":return new Date(r.getFullYear(),r.getMonth(),r.getDate()).getTime();case"x_week":case"week":case"x_month":case"month":return new Date(r.getFullYear(),r.getMonth()).getTime();default:return r.getTime()}}return n(e,this.options.subDomain)<n(t,this.options.subDomain)},getDayOfYear:f.time.format("%j"),getWeekNumber:function(e){"use strict";var t=this.options.weekStartOnMonday===!0?f.time.format("%W"):f.time.format("%U");return t(e)},getMonthWeekNumber:function(e){"use strict";typeof e=="number"&&(e=new Date(e));var t=this.getWeekNumber(new Date(e.getFullYear(),e.getMonth()));return this.getWeekNumber(e)-t-1},getWeekNumberInYear:function(e){"use strict";typeof e=="number"&&(e=new Date(e))},getDayCountInMonth:function(e){"use strict";return this.getEndOfMonth(e).getDate()},getDayCountInYear:function(e){"use strict";return typeof e=="number"&&(e=new Date(e)),new Date(e.getFullYear(),1,29).getMonth()===1?366:365},getWeekDay:function(e){"use strict";return this.options.weekStartOnMonday===!1?e.getDay():e.getDay()===0?6:e.getDay()-1},getEndOfMonth:function(e){"use strict";return typeof e=="number"&&(e=new Date(e)),new Date(e.getFullYear(),e.getMonth()+1,0)},jumpDate:function(e,t,n){"use strict";var r=new Date(e);switch(n){case"hour":r.setHours(r.getHours()+t);break;case"day":r.setHours(r.getHours()+t*24);break;case"week":r.setHours(r.getHours()+t*24*7);break;case"month":r.setMonth(r.getMonth()+t);break;case"year":r.setFullYear(r.getFullYear()+t)}return new Date(r)},getMinuteDomain:function(e,t){"use strict";var n=new Date(e.getFullYear(),e.getMonth(),e.getDate(),e.getHours()),r=null;return t instanceof Date?r=new Date(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours()):r=new Date(+n+t*1e3*60),f.time.minutes(Math.min(n,r),Math.max(n,r))},getHourDomain:function(e,t){"use strict";var n=new Date(e.getFullYear(),e.getMonth(),e.getDate(),e.getHours()),r=null;t instanceof Date?r=new Date(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours()):(r=new Date(n),r.setHours(r.getHours()+t));var o=f.time.hours(Math.min(n,r),Math.max(n,r)),s=0,i=o.length;for(s=0;s<i;s++)if(s>0&&o[s].getHours()===o[s-1].getHours()){this.DSTDomain.push(o[s].getTime()),o.splice(s,1);break}return typeof t=="number"&&o.length>Math.abs(t)&&o.splice(o.length-1,1),o},getDayDomain:function(e,t){"use strict";var n=new Date(e.getFullYear(),e.getMonth(),e.getDate()),r=null;return t instanceof Date?r=new Date(t.getFullYear(),t.getMonth(),t.getDate()):(r=new Date(n),r=new Date(r.setDate(r.getDate()+parseInt(t,10)))),f.time.days(Math.min(n,r),Math.max(n,r))},getWeekDomain:function(e,t){"use strict";var n;this.options.weekStartOnMonday===!1?n=new Date(e.getFullYear(),e.getMonth(),e.getDate()-e.getDay()):e.getDay()===1?n=new Date(e.getFullYear(),e.getMonth(),e.getDate()):e.getDay()===0?(n=new Date(e.getFullYear(),e.getMonth(),e.getDate()),n.setDate(n.getDate()-6)):n=new Date(e.getFullYear(),e.getMonth(),e.getDate()-e.getDay()+1);var r=new Date(n),o=t;return typeof t!="object"&&(o=new Date(r.setDate(r.getDate()+t*7))),this.options.weekStartOnMonday===!0?f.time.mondays(Math.min(n,o),Math.max(n,o)):f.time.sundays(Math.min(n,o),Math.max(n,o))},getMonthDomain:function(e,t){"use strict";var n=new Date(e.getFullYear(),e.getMonth()),r=null;return t instanceof Date?r=new Date(t.getFullYear(),t.getMonth()):(r=new Date(n),r=r.setMonth(r.getMonth()+t)),f.time.months(Math.min(n,r),Math.max(n,r))},getYearDomain:function(e,t){"use strict";var n=new Date(e.getFullYear(),0),r=null;return t instanceof Date?r=new Date(t.getFullYear(),0):r=new Date(e.getFullYear()+t,0),f.time.years(Math.min(n,r),Math.max(n,r))},getDomain:function(e,t){"use strict";switch(typeof e=="number"&&(e=new Date(e)),arguments.length<2&&(t=this.options.range),this.options.domain){case"hour":var n=this.getHourDomain(e,t);return typeof t=="number"&&n.length<t&&(t>0?n.push(this.getHourDomain(n[n.length-1],2)[1]):n.shift(this.getHourDomain(n[0],-2)[0])),n;case"day":return this.getDayDomain(e,t);case"week":return this.getWeekDomain(e,t);case"month":return this.getMonthDomain(e,t);case"year":return this.getYearDomain(e,t)}},getSubDomain:function(e){"use strict";typeof e=="number"&&(e=new Date(e));var t=this,n=function(i,a){switch(a){case"year":return t.getDayCountInYear(i);case"month":return t.getDayCountInMonth(i);case"week":return 7}},r=function(i,a){switch(a){case"hour":return 60;case"day":return 60*24;case"week":return 60*24*7}},o=function(i,a){switch(a){case"day":return 24;case"week":return 168;case"month":return t.getDayCountInMonth(i)*24}},s=function(i,a){if(a==="month"){var l=new Date(i.getFullYear(),i.getMonth()+1,0),h=t.getWeekNumber(l),p=t.getWeekNumber(new Date(i.getFullYear(),i.getMonth()));return p>h&&(p=0,h++),h-p+1}else if(a==="year")return t.getWeekNumber(new Date(i.getFullYear(),11,31))};switch(this.options.subDomain){case"x_min":case"min":return this.getMinuteDomain(e,r(e,this.options.domain));case"x_hour":case"hour":return this.getHourDomain(e,o(e,this.options.domain));case"x_day":case"day":return this.getDayDomain(e,n(e,this.options.domain));case"x_week":case"week":return this.getWeekDomain(e,s(e,this.options.domain));case"x_month":case"month":return this.getMonthDomain(e,12)}},getNextDomain:function(e){"use strict";return arguments.length===0&&(e=1),this.getDomain(this.jumpDate(this.getDomainKeys().pop(),e,this.options.domain),1)[0]},getPreviousDomain:function(e){"use strict";return arguments.length===0&&(e=1),this.getDomain(this.jumpDate(this.getDomainKeys().shift(),-e,this.options.domain),1)[0]},getDatas:function(e,t,n,r,o,s){"use strict";var i=this;arguments.length<5&&(o=!0),arguments.length<6&&(s=this.APPEND_ON_UPDATE);var a=function(w,c){o!==!1?typeof o=="function"?c=o(c):typeof i.options.afterLoadData=="function"?c=i.options.afterLoadData(c):console.log("Provided callback for afterLoadData is not a function."):(i.options.dataType==="csv"||i.options.dataType==="tsv")&&(c=this.interpretCSV(c)),i.parseDatas(c,s,t,n),typeof r=="function"&&r()};switch(typeof e){case"string":if(e==="")return a(null,{}),!0;var l=this.parseURI(e,t,n),h="GET";i.options.dataPostPayload!==null&&(h="POST");var p=null;i.options.dataPostPayload!==null&&(p=this.parseURI(i.options.dataPostPayload,t,n));var m=null;switch(this.options.dataType){case"json":m=f.json(l);break;case"csv":m=f.csv(l);break;case"tsv":m=f.tsv(l);break;case"txt":m=f.text(l,"text/plain");break}if(i.options.dataRequestHeaders!==null)for(var d in i.options.dataRequestHeaders)i.options.dataRequestHeaders.hasOwnProperty(d)&&m.header(d,i.options.dataRequestHeaders[d]);return m.send(h,p,a),!1;case"object":if(e===Object(e))return a(null,e),!1;default:return a(null,{}),!0}},parseDatas:function(e,t,n,r){"use strict";t===this.RESET_ALL_ON_UPDATE&&this._domains.forEach(function(m,d){d.forEach(function(w,c,y){y[c].v=null})});var o={},s=function(m){return m.t};for(var i in e){var a=new Date(i*1e3),l=this.getDomain(a)[0].getTime();if(this.DSTDomain.indexOf(l)>=0&&this._domains.has(l-3600*1e3)&&(l-=3600*1e3),!(isNaN(i)||!e.hasOwnProperty(i)||!this._domains.has(l)||!(l>=+n&&l<+r))){var h=this._domains.get(l);o.hasOwnProperty(l)||(o[l]=h.map(s));var p=o[l].indexOf(this._domainType[this.options.subDomain].extractUnit(a));t===this.RESET_SINGLE_ON_UPDATE||isNaN(h[p].v)?h[p].v=e[i]:h[p].v+=e[i]}}},parseURI:function(e,t,n){"use strict";return e=e.replace(/\{\{t:start\}\}/g,t.getTime()/1e3),e=e.replace(/\{\{t:end\}\}/g,n.getTime()/1e3),e=e.replace(/\{\{d:start\}\}/g,t.toISOString()),e=e.replace(/\{\{d:end\}\}/g,n.toISOString()),e},interpretCSV:function(e){"use strict";var t={},n=Object.keys(e[0]),r,o;for(r=0,o=e.length;r<o;r++)t[e[r][n[0]]]=+e[r][n[1]];return t},resize:function(){"use strict";var e=this,t=e.options,n=t.displayLegend?e.Legend.getDim("width")+t.legendMargin[1]+t.legendMargin[3]:0,r=t.displayLegend?e.Legend.getDim("height")+t.legendMargin[0]+t.legendMargin[2]:0,o=e.graphDim.width-t.domainGutter-t.cellPadding,s=e.graphDim.height-t.domainGutter-t.cellPadding,i=0;t.dayLabel&&t.domain==="month"&&t.subDomain==="day"&&(i=t.cellSize+t.cellPadding),this.root.transition().duration(t.animationDuration).attr("width",function(){return t.legendVerticalPosition==="middle"||t.legendVerticalPosition==="center"?o+n+i:Math.max(o,n)+i}).attr("height",function(){return t.legendVerticalPosition==="middle"||t.legendVerticalPosition==="center"?Math.max(s,r):s+r}),this.root.select(".graph").transition().duration(t.animationDuration).attr("y",function(){return t.legendVerticalPosition==="top"?r:0}).attr("x",function(){return(t.legendVerticalPosition==="middle"||t.legendVerticalPosition==="center")&&t.legendHorizontalPosition==="left"?n+i:i})},next:function(e){"use strict";return arguments.length===0&&(e=1),this.loadNextDomain(e)},previous:function(e){"use strict";return arguments.length===0&&(e=1),this.loadPreviousDomain(e)},jumpTo:function(e,t){"use strict";arguments.length<2&&(t=!1);var n=this.getDomainKeys(),r=n[0],o=n[n.length-1];return e<r?this.loadPreviousDomain(this.getDomain(r,e).length):t?this.loadNextDomain(this.getDomain(r,e).length):e>o?this.loadNextDomain(this.getDomain(o,e).length):!1},rewind:function(){"use strict";this.jumpTo(this.options.start,!0)},update:function(e,t,n){"use strict";arguments.length===0&&(e=this.options.data),arguments.length<2&&(t=!0),arguments.length<3&&(n=this.RESET_ALL_ON_UPDATE);var r=this.getDomainKeys(),o=this;this.getDatas(e,new Date(r[0]),this.getSubDomain(r[r.length-1]).pop(),function(){o.fill(),o.afterUpdate()},t,n)},setLegend:function(){"use strict";var e=this.options.legend.slice(0);arguments.length>=1&&Array.isArray(arguments[0])&&(this.options.legend=arguments[0]),arguments.length>=2&&(Array.isArray(arguments[1])&&arguments[1].length>=2?this.options.legendColors=[arguments[1][0],arguments[1][1]]:this.options.legendColors=arguments[1]),(arguments.length>0&&!ne(e,this.options.legend)||arguments.length>=2)&&(this.Legend.buildColors(),this.fill()),this.Legend.redraw(this.graphDim.width-this.options.domainGutter-this.options.cellPadding)},removeLegend:function(){"use strict";return this.options.displayLegend?(this.options.displayLegend=!1,this.Legend.remove(),!0):!1},showLegend:function(){"use strict";return this.options.displayLegend?!1:(this.options.displayLegend=!0,this.Legend.redraw(this.graphDim.width-this.options.domainGutter-this.options.cellPadding),!0)},highlight:function(e){"use strict";return(this.options.highlight=this.expandDateSetting(e)).length>0?(this.fill(),!0):!1},destroy:function(e){"use strict";return this.root.transition().duration(this.options.animationDuration).attr("width",0).attr("height",0).remove().each("end",function(){typeof e=="function"?e():typeof e!="undefined"&&console.log("Provided callback for destroy() is not a function.")}),null},getSVG:function(){"use strict";for(var e={".cal-heatmap-container":{},".graph":{},".graph-rect":{},"rect.highlight":{},"rect.now":{},"rect.highlight-now":{},"text.highlight":{},"text.now":{},"text.highlight-now":{},".domain-background":{},".graph-label":{},".subdomain-text":{},".q0":{},".qi":{}},t=1,n=this.options.legend.length+1;t<=n;t++)e[".q"+t]={};var r=this.root,o=["stroke","stroke-width","stroke-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-miterlimit","fill","fill-opacity","fill-rule","marker","marker-start","marker-mid","marker-end","alignement-baseline","baseline-shift","dominant-baseline","glyph-orientation-horizontal","glyph-orientation-vertical","kerning","text-anchor","shape-rendering","text-transform","font-family","font","font-size","font-weight"],s=function(E,_,Y){o.indexOf(_)!==-1&&(e[E][_]=Y)},i=function(E){return r.select(E)[0][0]};for(var a in e)if(e.hasOwnProperty(a)){var l=i(a);if(l!==null){if("getComputedStyle"in window){var h=getComputedStyle(l,null);if(h.length!==0)for(var p=0;p<h.length;p++)s(a,h.item(p),h.getPropertyValue(h.item(p)));else for(var m in h)h.hasOwnProperty(m)&&s(a,m,h[m])}else if("currentStyle"in l){var d=l.currentStyle;for(var w in d)s(a,w,d[w])}}}var c='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><style type="text/css"><![CDATA[ ';for(var y in e){c+=y+` {
`;for(var x in e[y])c+="	"+x+":"+e[y][x]+`;
`;c+=`}
`}return c+="]]></style>",c+=new XMLSerializer().serializeToString(this.root[0][0]),c+="</svg>",c}};var T=function(){"use strict";this.positions=f.map()};T.prototype.getPosition=function(e){"use strict";return this.positions.get(e)};T.prototype.getPositionFromIndex=function(e){"use strict";var t=this.getKeys();return this.positions.get(t[e])};T.prototype.getLast=function(){"use strict";var e=this.getKeys();return this.positions.get(e[e.length-1])};T.prototype.setPosition=function(e,t){"use strict";this.positions.set(e,t)};T.prototype.shiftRightBy=function(e){"use strict";this.positions.forEach(function(n,r){this.set(n,r-e)});var t=this.getKeys();this.positions.remove(t[0])};T.prototype.shiftLeftBy=function(e){"use strict";this.positions.forEach(function(n,r){this.set(n,r+e)});var t=this.getKeys();this.positions.remove(t[t.length-1])};T.prototype.getKeys=function(){"use strict";return this.positions.keys().sort(function(e,t){return parseInt(e,10)-parseInt(t,10)})};var C=function(e){"use strict";this.calendar=e,this.computeDim(),e.options.legendColors!==null&&this.buildColors()};C.prototype.computeDim=function(){"use strict";var e=this.calendar.options;this.dim={width:e.legendCellSize*(e.legend.length+1)+e.legendCellPadding*e.legend.length,height:e.legendCellSize}};C.prototype.remove=function(){"use strict";this.calendar.root.select(".graph-legend").remove(),this.calendar.resize()};C.prototype.redraw=function(e){"use strict";if(!this.calendar.options.displayLegend)return!1;var t=this,n=this.calendar,r=n.root,o,s=n.options;this.computeDim();var i=s.legend.slice(0);i.push(i[i.length-1]+1);var a=n.root.select(".graph-legend");a[0][0]!==null?(r=a,o=r.select("g").selectAll("rect").data(i)):(r=s.legendVerticalPosition==="top"?r.insert("svg",".graph"):r.append("svg"),r.attr("x",h()).attr("y",p()),o=r.attr("class","graph-legend").attr("height",t.getDim("height")).attr("width",t.getDim("width")).append("g").selectAll().data(i)),o.enter().append("rect").call(l).attr("class",function(m){return n.Legend.getClass(m,n.legendScale===null)}).attr("fill-opacity",0).call(function(m){n.legendScale!==null&&s.legendColors!==null&&s.legendColors.hasOwnProperty("base")&&m.attr("fill",s.legendColors.base)}).append("title"),o.exit().transition().duration(s.animationDuration).attr("fill-opacity",0).remove(),o.transition().delay(function(m,d){return s.animationDuration*d/10}).call(l).attr("fill-opacity",1).call(function(m){m.attr("fill",function(d,w){return n.legendScale===null?"":w===0?n.legendScale(d-1):n.legendScale(s.legend[w-1])}),m.attr("class",function(d){return n.Legend.getClass(d,n.legendScale===null)})});function l(m){m.attr("width",s.legendCellSize).attr("height",s.legendCellSize).attr("x",function(d,w){return w*(s.legendCellSize+s.legendCellPadding)})}o.select("title").text(function(m,d){return d===0?n.formatStringWithObject(s.legendTitleFormat.lower,{min:s.legend[d],name:s.itemName[1]}):d===i.length-1?n.formatStringWithObject(s.legendTitleFormat.upper,{max:s.legend[d-1],name:s.itemName[1]}):n.formatStringWithObject(s.legendTitleFormat.inner,{down:s.legend[d-1],up:s.legend[d],name:s.itemName[1]})}),r.transition().duration(s.animationDuration).attr("x",h()).attr("y",p()).attr("width",t.getDim("width")).attr("height",t.getDim("height")),r.select("g").transition().duration(s.animationDuration).attr("transform",function(){return s.legendOrientation==="vertical"?"rotate(90 "+s.legendCellSize/2+" "+s.legendCellSize/2+")":""});function h(){switch(s.legendHorizontalPosition){case"right":return s.legendVerticalPosition==="center"||s.legendVerticalPosition==="middle"?e+s.legendMargin[3]:e-t.getDim("width")-s.legendMargin[1];case"middle":case"center":return Math.round(e/2-t.getDim("width")/2);default:return s.legendMargin[3]}}function p(){return s.legendVerticalPosition==="bottom"?n.graphDim.height+s.legendMargin[0]-s.domainGutter-s.cellPadding:s.legendMargin[0]}n.resize()};C.prototype.getDim=function(e){"use strict";var t=this.calendar.options.legendOrientation==="horizontal";switch(e){case"width":return this.dim[t?"width":"height"];case"height":return this.dim[t?"height":"width"]}};C.prototype.buildColors=function(){"use strict";var e=this.calendar.options;if(e.legendColors===null)return this.calendar.legendScale=null,!1;var t=[];if(Array.isArray(e.legendColors))t=e.legendColors;else if(e.legendColors.hasOwnProperty("min")&&e.legendColors.hasOwnProperty("max"))t=[e.legendColors.min,e.legendColors.max];else return e.legendColors=null,!1;var n=e.legend.slice(0);n[0]>0?n.unshift(0):n[0]<=0&&n.unshift(n[0]-(n[n.length-1]-n[0])/n.length);var r=f.scale.linear().range(t).interpolate(f.interpolateHcl).domain([f.min(n),f.max(n)]),o=n.map(function(s){return r(s)});return this.calendar.legendScale=f.scale.threshold().domain(e.legend).range(o),!0};C.prototype.getClass=function(e,t){"use strict";if(e===null||isNaN(e))return"";for(var n=[this.calendar.options.legend.length+1],r=0,o=this.calendar.options.legend.length-1;r<=o;r++){if(this.calendar.options.legend[0]>0&&e<0){n=["1","i"];break}if(e<=this.calendar.options.legend[r]){n=[r+1];break}}return e===0&&n.push(0),n.unshift(""),(n.join(" r")+(t?n.join(" q"):"")).trim()};function te(e,t){"use strict";for(var n in t)try{t[n].constructor===Object?e[n]=te(e[n],t[n]):e[n]=t[n]}catch(r){e[n]=t[n]}return e}function ne(e,t){"use strict";if(!t||!e||e.length!==t.length)return!1;for(var n=0;n<e.length;n++)if(e[n]instanceof Array&&t[n]instanceof Array){if(!ne(e[n],t[n]))return!1}else if(e[n]!==t[n])return!1;return!0}typeof define=="function"&&define.amd?define(["d3"],function(){"use strict";return N}):typeof module=="object"&&module.exports?module.exports=N:window.CalHeatMap=N;function S(e,t){let n=globalThis.pycmd;return typeof n!="function"?!1:n(e,t)}var V="review-heatmap:last-today-progress";var P;function ye(e){try{let t=JSON.parse(sessionStorage.getItem(V)||"null");if((t==null?void 0:t.context)===e&&Number.isFinite(t.percent)&&t.percent>=0&&typeof t.color=="string")return t}catch(t){}return null}function K(e){try{e?sessionStorage.setItem(V,JSON.stringify(e)):sessionStorage.removeItem(V)}catch(t){}}function G(e,t,n,r,o){let s=(l,h,p)=>3*F(1-l,2)*l*h+3*(1-l)*F(l,2)*p+F(l,3),i=0,a=1;for(let l=0;l<16;l++){let h=(i+a)/2;s(h,t,r)<e?i=h:a=h}return s((i+a)/2,n,o)}function De(e){return e<=0?0:e>=1?1:e<.09?.05*G(e/.09,.4,0,.55,.5):e<.45?.05+.47*G((e-.09)/.36,.3,.3,.45,.8):.52+.48*G((e-.45)/.55,.3,.45,.6,.9)}function ie(e){if(/^#[\da-f]{6}$/i.test(e))return[1,3,5].map(r=>parseInt(e.slice(r,r+2),16)).concat(1);let t=/^rgba?\(([\d.,\s]+)\)$/.exec(e);if(!t)return null;let n=t[1].split(",").map(Number);return n.length===3&&n.push(1),n.length===4&&n.every(Number.isFinite)?n:null}function ve(e,t,n){let r=ie(e),o=ie(t);return!r||!o?t:`rgba(${r.map((i,a)=>{let l=i+(o[a]-i)*n;return a===3?l.toFixed(4):Math.round(l)}).join(", ")})`}function xe(e,t,n){let r=ye(e.context)||e,o,s,i=()=>{window.clearTimeout(o),s!==void 0&&window.cancelAnimationFrame(s)},a=()=>{i(),document.removeEventListener("visibilitychange",p),window.removeEventListener("pagehide",a),P===a&&(P=void 0)},l=m=>{r=m,t(m),K(m)},h=()=>{if(!n()){a();return}if(document.hidden)return;if(l(r),r.percent===e.percent&&r.color===e.color||window.matchMedia("(prefers-reduced-motion: reduce)").matches){l(e),a();return}let m=r;o=window.setTimeout(()=>{let d,w=c=>{if(!n()){a();return}if(document.hidden)return;d===void 0&&(d=c);let y=Math.min(1,(c-d)/1400),x=De(y);l(y===1?e:q($({},e),{percent:m.percent+(e.percent-m.percent)*x,color:x===0?m.color:ve(m.color,e.color,x)})),y<1?s=window.requestAnimationFrame(w):a()};s=window.requestAnimationFrame(w)},650)},p=()=>{i(),h()};P=a,document.addEventListener("visibilitychange",p),window.addEventListener("pagehide",a),t(r),h()}function re(e){var i;P==null||P(),(i=document.getElementById("review-heatmap-progress"))==null||i.remove();let t=document.getElementById("studiedToday");if(!t)return;if(!e){K(null);return}let n=document.createElement("span");n.id="review-heatmap-progress",n.className="rh-today-progress";let r=document.createElement("span");r.className="rh-today-progress-track",r.setAttribute("role","progressbar"),r.setAttribute("aria-label","Today's activity"),r.setAttribute("aria-valuemin","0"),r.setAttribute("aria-valuemax","100");let o=document.createElement("span");o.className="rh-today-progress-fill";let s=document.createElement("span");s.className="rh-today-progress-label",r.appendChild(o),n.append(r,s),t.appendChild(n),e.percent===null||!Number.isFinite(e.percent)?(K(null),o.style.width="0%",s.textContent="No baseline",n.title="Choose a reference day in Review Heatmap Options \u2192 Display Mode, or allow automatic selection after seven completed study days.",r.setAttribute("aria-valuetext","No activity baseline available")):xe(q($({},e),{percent:Math.max(0,e.percent)}),a=>{let l=Math.min(100,a.percent),h=`${a.percent.toLocaleString(void 0,{maximumFractionDigits:1})}%`;o.style.width=`${l}%`,o.style.backgroundColor=a.color,s.textContent=h,n.title=`Today's activity: ${h} of baseline. 100% is 85% of the reference day's activity. Uses the heatmap's included decks.`,r.setAttribute("aria-valuenow",String(l)),r.setAttribute("aria-valuetext",`${h} of baseline`)},()=>n.isConnected)}function k(e){return Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/1e3}function M(e){let t=new Date(e*1e3);return new Date(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())}function U(e){let t=Math.round(Math.max(0,e)/1e3);if(e>0&&t===0)return"<1 s";if(t<60)return`${t} s`;let n=Math.floor(t/60);if(n<60)return`${n} min`;let r=Math.floor(n/60),o=n%60;return o?`${r} h ${o} min`:`${r} h`}function ae(e,t){let n=U(t).replace("<","&lt;"),r=e===1?"review":"reviews";return`<b>${n}</b> recorded \xB7 <b>${e.toLocaleString()}</b> ${r}`}var O=86400;function oe(e,t,n,r){t<e&&([e,t]=[t,e]);let o=0,s=0,i=0,a=0,l=0,h=null;for(let d=e;d<=t;d+=O){let[w,c]=r(d);w<=0||(o+=1,s+=w,i+=c,l=h===d-O?l+1:1,a=Math.max(a,l),h=d)}let p=(t-e)/O+1,m=h!==null&&(h===t||t===n&&h===t-O)?l:0;return{start:e,end:t,days:p,activeDays:o,total:s,milliseconds:i,longest:a,final:m,average:Math.round(s/Math.max(o,1)),percent:Math.round(100*o/p)}}function H(e,t){let n="rh-col0";for(let[r,o]of t)if(n=o,e<=r)break;return n}function R(e,t){return`${e} ${t}${Math.abs(e)>1?"s":""}`}function j(e,t){let n={month:"short",day:"numeric"};return t&&(n.year="numeric"),M(e).toLocaleDateString("en-US",n)}function se(e,t){if(e===t)return j(e,!0);let n=M(e).getFullYear()===M(t).getFullYear();return`${j(e,!n)} \u2013 ${j(t,!0)}`}var le=document.createElement("style");le.textContent=J+`
`+ee()+`
`+Q;document.head.appendChild(le);var Se="var(--rh-period-stroke)",ke="1px",Me="2.5px",B=new WeakMap,A=class{constructor(t){this.options=t;D(this,"heatmap");D(this,"paletteButton");D(this,"newCardsButton");D(this,"calendar");D(this,"container");D(this,"baselineMode");D(this,"showNewCards",!1);D(this,"reviewData",{});D(this,"layerStorageKey");D(this,"periodStorageKey");D(this,"period",null);D(this,"hovered",null);D(this,"hintReported",!1);D(this,"today");var n,r,o,s;this.heatmap=null,this.calendar=document.getElementById("cal-heatmap"),this.container=(n=this.calendar)==null?void 0:n.closest(".rh-container"),this.today=Math.floor(t.today/1e3),this.baselineMode=((r=this.container)==null?void 0:r.classList.contains("rh-baseline"))||!1,this.newCardsButton=document.getElementById("review-heatmap-new-cards"),(o=this.newCardsButton)==null||o.style.setProperty("--rh-review-accent",W(t.showPaletteButton?"lime":t.theme)),(s=this.newCardsButton)==null||s.style.setProperty("--rh-new-accent",W("ice")),this.layerStorageKey=`rh-first-reviews:${t.viewSession}:${t.referenceScope}`;try{this.showNewCards=sessionStorage.getItem(this.layerStorageKey)==="true"}catch(i){}this.periodStorageKey=`rh-period:${t.viewSession}:${t.referenceScope}`;try{let i=JSON.parse(sessionStorage.getItem(this.periodStorageKey)||"null");this.isDay(i==null?void 0:i.anchor)&&(i.end===null||this.isDay(i.end))&&(this.period={anchor:i.anchor,end:i.end})}catch(i){}this.paletteButton=document.getElementById("review-heatmap-palette"),this.updateLayerControls(),window.setInterval(()=>this.refreshPaletteVisibility(),1e3)}isDay(t){return typeof t=="number"&&Number.isInteger(t)&&t>=0&&t%86400===0&&t<=this.today}statsLines(){var n;let t=[];for(let[r,o]of[[".rh-review-stats .streak",!1],[".rh-new-card-stats .streak",!0]]){let s=(n=this.container)==null?void 0:n.querySelector(r);s&&(B.has(s)||B.set(s,s.innerHTML),t.push({element:s,original:B.get(s),newCards:o}))}return t}setPaletteVisibility(t){this.paletteButton&&(this.paletteButton.hidden=!t)}refreshPaletteVisibility(){S("revhm_palettevisible",t=>this.setPaletteVisibility(t===!0))}create(t){this.reviewData=t;let n=M(this.options.today/1e3),r=new Date(n),o=M(this.options.start/1e3),s=M(this.options.stop/1e3);if(this.options.domain==="month"){let l=this.options.range/2,h=Math.round(l-1),p=Math.round(l+1);r.setDate(1),r.setMonth(r.getMonth()-h),o.getTime()>r.getTime()&&(r=o);let m=new Date(n);m.setDate(1),m.setMonth(m.getMonth()+p),m.getTime()>s.getTime()&&(s=m)}let i=new N,a=()=>{let l=this.showNewCards?this.options.firstReviewColors:this.options.dayColors;i.root.selectAll(".graph-domain rect").style("fill",h=>l[k(new Date(h.t))]||null),this.strokeCells(i)};i.init({domain:this.options.domain,subDomain:this.options.subdomain,range:this.options.range,minDate:o,maxDate:s,cellSize:10,verticalOrientation:!1,dayLabel:!0,domainMargin:[1,1,1,1],itemName:["card","cards"],highlight:n,today:n,start:r,legend:this.showNewCards?this.options.firstReviewLegend:this.options.legend,displayLegend:!1,domainLabelFormat:this.options.domLabForm,tooltip:!0,afterLoad:a,onComplete:a,afterLoadNextDomain:a,afterLoadPreviousDomain:a,afterUpdate:a,subDomainTitleFormat:(l,h,p)=>this.tooltipText(l,h,p,n)+this.mouseHintHtml(),onClick:null,afterLoadData:function(h){let p={};for(let m in h){let d=h[m],w=M(Number(m)),c=Math.floor(w.getTime()/1e3);p[c]=d}return p},data:this.showNewCards?this.options.firstReviews:t}),this.heatmap=i,this.bindCellEvents(),this.renderPeriod(),this.period&&document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",()=>this.renderPeriod(),{once:!0})}tooltipText(t,n,r,o){if(this.showNewCards){let l=this.options.firstReviews[k(new Date(r.t))]||0;return l?`<b>${l.toLocaleString()}</b> new ${l===1?"card":"cards"} first reviewed on ${n.date}`:`<b>No</b> first reviews on ${n.date}`}let s=this.options.history[k(new Date(r.t))];if(s&&r.v>=0)return`${ae(s[0],s[1])} on ${n.date}`;let i=n.count;if(i!==void 0&&i.startsWith("-")&&(i=i.substring(1)),t)return`<b>No</b> ${r.t>o.getTime()?"cards due":"reviews"} on ${n.date}`;let a=Math.abs(r.v)==1?"card":"cards";return`<b>${i}</b> ${a} <b>${r.v<0?"due":"reviewed"}</b> ${n.connector} ${n.date}`}mouseHintHtml(){return this.options.mouseHint?'<span class="rh-mouse-hint">New: middle-click opens the browser, click two days to select a period</span>':""}reportMouseHint(){!this.options.mouseHint||this.hintReported||S(`revhm_mousehint:${this.today}`)!==!1&&(this.hintReported=!0)}browse(t,n){if(n===null||n==0)return;if(this.showNewCards){S(`revhm_firstreviews:${this.options.referenceScope},${k(t)}`);return}let r=this.options.whole?"":"deck:current ",o=(k(t)-this.today)/86400;if(n>=0)if(window.rhNewFinderAPI)r+="prop:rated="+o;else{let s=new Date(t.getFullYear(),t.getMonth(),t.getDate(),this.options.offset).getTime(),i=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1,this.options.offset).getTime();r+="rid:"+s+":"+i}else r+="prop:due="+o;S("revhm_browse:"+r)}cellData(t){let n=t,r=n==null?void 0:n.__data__;return typeof(n==null?void 0:n.tagName)!="string"||n.tagName.toLowerCase()!=="rect"||typeof(r==null?void 0:r.t)!="number"?null:r}bindCellEvents(){let t=this.calendar;t&&(t.addEventListener("click",n=>{let r=n.button===0?this.cellData(n.target):null;r&&this.pickDay(k(new Date(r.t)))}),t.addEventListener("mousedown",n=>{let r=n.button===1?this.cellData(n.target):null;r&&(n.preventDefault(),this.browse(new Date(r.t),r.v))}),t.addEventListener("mouseover",n=>{let r=this.cellData(n.target);if(!r)return;this.reportMouseHint();let o=k(new Date(r.t));o!==this.hovered&&(this.hovered=o,this.onHoverChange())}),t.addEventListener("mouseleave",()=>{this.hovered!==null&&(this.hovered=null,this.onHoverChange())}))}onHoverChange(){this.period&&this.period.end===null&&this.renderPeriod()}pickDay(t){if(t>this.today)return;let n=this.period;n?n.end===null?this.period=t===n.anchor?null:{anchor:n.anchor,end:t}:this.period=t===n.anchor||t===n.end?null:{anchor:t,end:null}:this.period={anchor:t,end:null},this.savePeriod(),this.renderPeriod()}savePeriod(){try{this.period?sessionStorage.setItem(this.periodStorageKey,JSON.stringify(this.period)):sessionStorage.removeItem(this.periodStorageKey)}catch(t){}}periodEdges(){var r;let t=this.period;if(!t)return null;let n=(r=t.end)!=null?r:this.hovered===null?t.anchor:Math.min(this.hovered,this.today);return[t.anchor,n]}periodBounds(){let t=this.periodEdges();return t&&(t[1]<t[0]?[t[1],t[0]]:t)}strokeCells(t=this.heatmap){let n=this.periodBounds(),r=this.periodEdges(),o=s=>{if(!n||!r||typeof(s==null?void 0:s.t)!="number")return null;let i=k(new Date(s.t));return i<n[0]||i>n[1]?null:r.includes(i)?Me:ke};t==null||t.root.selectAll(".graph-domain rect").style("stroke",s=>o(s)&&Se).style("stroke-width",o)}renderPeriod(){this.strokeCells();let t=this.periodBounds();for(let n of this.statsLines()){let r=t&&this.periodLine(t,n.newCards);n.element.innerHTML=r?r.html:n.original,n.element.title=r?r.title:""}}periodLine([t,n],r){var w;let o=oe(t,n,this.today,r?c=>[this.options.firstReviews[c]||0,0]:c=>this.options.history[c]||[0,0]),s=this.options.statsLevels,i=r?"first reviews":"review activity",a=r?`${o.total.toLocaleString()} new ${o.total===1?"card":"cards"} first reviewed`:`${U(o.milliseconds)} recorded, ${o.total.toLocaleString()} ${o.total===1?"review":"reviews"}`,l=((w=this.period)==null?void 0:w.end)===null?"Click another day to fix the period, or its first day again to clear it.":"Click the period's first or last day to clear it, or another day to start over.",h=(c,y,x)=>`<span title="${x}" class="sstats ${y}">${c}</span>`,p=c=>`<span class="streak-info">${c}</span>`,m=[p(r?"New cards/day:":"Daily average:"),h(R(o.average,"card"),H(o.average,r?s.firstCards:s.cards),r?"Average first reviews on days with new cards in the period":"Average reviews on active days in the period"),p(r?"Days with new cards:":"Days learned:"),h(`${o.percent}%`,H(o.percent,s.percentage),`Percentage of days with ${i} in the period`),p("Longest streak:"),h(R(o.longest,"day"),H(o.longest,s.streak),`Longest continuous streak of ${i} in the period`),p("Streak at end:"),h(R(o.final,"day"),H(o.final,s.streak),`Streak of ${i} running on the period's last day`)].join(" "),d=`${se(t,n)}, ${R(o.days,"day")}: ${a}. ${l}`;return{html:m,title:d}}updateLayerControls(){var t,n,r,o,s;if((t=this.container)==null||t.classList.toggle("rh-new-cards",this.showNewCards),(n=this.container)==null||n.classList.toggle("rh-baseline",this.baselineMode&&!this.showNewCards),(r=this.container)==null||r.classList.toggle(`rh-theme-${this.options.theme}`,!this.showNewCards),(o=this.container)==null||o.classList.toggle("rh-theme-ice",this.showNewCards),(s=this.newCardsButton)==null||s.setAttribute("aria-checked",String(this.showNewCards)),this.newCardsButton){let i=this.showNewCards?"Show all reviews":"Show first reviews of new cards";this.newCardsButton.title=i}this.setPaletteVisibility(this.options.showPaletteButton)}onToggleNewCards(){if(this.heatmap){this.showNewCards=!this.showNewCards;try{sessionStorage.setItem(this.layerStorageKey,String(this.showNewCards))}catch(t){}this.updateLayerControls(),this.heatmap.options.data=this.showNewCards?this.options.firstReviews:this.reviewData,this.heatmap.setLegend(this.showNewCards?this.options.firstReviewLegend:this.options.legend),this.heatmap.update(this.heatmap.options.data)}}onHmHome(t,n){t.shiftKey?S("revhm_modeswitch"):this.heatmap.rewind()}onHmNavigate(t,n,r){r==="next"?t.shiftKey?this.heatmap.jumpTo(this.heatmap.options.maxDate,!1):this.heatmap.next(this.heatmap.options.range):t.shiftKey?this.heatmap.jumpTo(this.heatmap.options.minDate,!1):this.heatmap.previous(this.heatmap.options.range)}onHmOpts(t,n){t.shiftKey?S("revhm_themeswitch"):S(`revhm_opts:${this.options.referenceScope}`)}onHmGradient(){S("revhm_gradient")}onChooseReference(){S(`revhm_choosereference:${this.options.referenceScope}`)}onDismissReference(t){S(`revhm_dismissreference:${this.options.referenceScope}`,n=>{var r;n===!0&&((r=t.closest(".rh-reference-reminder"))==null||r.remove())})}};D(A,"updateTodayProgress",re);globalThis.ReviewHeatmap=A;})();
/*! cal-heatmap v3.6.3.2-anki2150 (2022)
 *  ---------------------------------------------
 *  Fork of Cal-HeatMap for use in the Anki add-on Review Heatmap
 *  https://github.com/glutanimate/cal-heatmap
 *  Licensed under the MIT license
 *  Copyright 2014 Wan Qi Chen
 *  Copyright 2018-2022 Glutanimate
 *  Contributors: gakada, Srdjan Prpa
  */
