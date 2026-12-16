/* eslint-disable @next/next/no-img-element -- tiny static files, needed before hydration */

// "Neitong" in Calistoga as outlines, so the loader never waits for the font.
const NAME_PATH =
  "M180 250Q164 250 157 246Q150 241 144 233L57 101V213Q57 222 63 225Q69 229 80 229Q80 240 73 248H8Q1 240 1 229Q12 229 17 225Q23 222 23 213V67Q23 59 17 55Q11 51 0 51Q0 40 7 32H50Q59 32 68 39Q77 46 85 58L155 170V67Q155 59 150 55Q144 51 133 51Q133 46 135 41Q137 36 140 32H206Q214 40 214 51Q203 51 198 55Q192 59 192 67V250ZM307 251Q273 251 252 229Q231 207 231 168Q231 141 242 121Q252 101 269 91Q287 80 309 80Q337 80 354 97Q371 113 371 142Q371 154 367 163Q363 172 351 172H284Q285 196 295 206Q306 217 323 217Q333 217 342 213Q351 210 359 204Q362 207 363 212Q365 217 365 220Q365 225 358 233Q351 240 338 246Q325 251 307 251ZM284 148H315Q321 148 322 144Q323 140 323 134Q323 114 319 108Q314 102 307 102Q302 102 297 106Q292 110 288 120Q285 130 284 148ZM434 58Q421 58 413 50Q405 42 405 29Q405 16 413 8Q422 0 435 0Q448 0 456 8Q464 16 464 29Q464 42 456 50Q448 58 434 58ZM400 248Q396 245 394 241Q392 237 392 232Q401 232 406 228Q410 224 410 215V125Q410 117 406 113Q402 108 390 108V95Q394 92 404 89Q413 85 425 82Q436 80 445 80Q452 80 455 83Q458 86 458 94V215Q458 224 463 228Q468 232 477 232Q477 237 475 241Q473 245 470 248ZM558 250Q545 250 534 246Q524 241 517 229Q510 217 510 197V112H491V93Q499 91 507 82Q514 73 519 59Q525 46 526 32Q532 31 537 31Q549 31 554 38Q559 45 559 51V84H595Q595 91 594 99Q593 106 590 112H559V199Q559 209 563 212Q567 215 574 215Q580 215 586 212Q592 209 596 205Q600 207 601 213Q602 218 602 221Q602 228 597 235Q593 241 583 246Q573 250 558 250ZM695 252Q673 252 655 243Q638 233 629 215Q620 197 620 169Q620 140 629 120Q639 100 657 90Q675 80 698 80Q720 80 737 90Q754 99 763 118Q773 137 773 164Q773 193 763 213Q753 232 735 242Q717 252 695 252ZM697 230Q704 230 708 225Q713 221 716 208Q718 196 718 172Q718 143 716 128Q713 113 708 107Q702 102 695 102Q689 102 684 107Q679 111 676 124Q673 137 673 161Q673 190 676 205Q679 219 685 225Q690 230 697 230ZM805 248Q801 245 799 241Q797 237 797 232Q807 232 811 228Q815 224 815 215V124Q815 116 810 113Q806 109 794 109V95Q801 91 812 87Q823 84 833 82Q844 80 849 80Q856 80 860 84Q864 88 865 101Q873 92 885 86Q896 80 912 80Q934 80 945 91Q956 102 956 128V213Q956 228 971 231L971 240Q968 243 961 245Q954 248 947 249Q939 250 932 250Q918 250 912 245Q906 240 906 229V133Q906 120 900 115Q895 110 887 110Q874 110 865 120V215Q865 224 869 228Q873 232 882 232Q882 241 875 248ZM1059 197Q1049 197 1039 195V196Q1039 204 1046 207Q1052 210 1067 211Q1106 214 1126 226Q1146 237 1146 260Q1146 272 1139 283Q1132 293 1121 301Q1109 309 1093 313Q1078 317 1062 317Q1023 317 1006 304Q988 290 988 269Q988 258 996 248Q1004 239 1018 234Q1011 229 1009 223Q1008 217 1008 209Q1008 204 1012 198Q1016 193 1024 189Q1009 182 1001 168Q993 154 993 139Q993 123 1001 110Q1008 97 1024 89Q1039 82 1061 82H1062Q1065 82 1070 82Q1076 82 1081 83Q1102 83 1114 83Q1125 82 1131 82Q1137 81 1142 80Q1146 80 1147 84Q1149 89 1149 93Q1149 99 1146 103Q1143 107 1137 107Q1134 107 1127 104Q1119 101 1112 98Q1123 107 1128 117Q1134 128 1134 138Q1134 167 1114 182Q1094 197 1059 197ZM1064 177Q1074 177 1079 166Q1083 155 1083 134Q1083 117 1078 109Q1073 102 1064 102Q1054 102 1050 113Q1046 123 1046 142Q1046 159 1050 168Q1055 177 1064 177ZM1035 261Q1035 274 1043 283Q1051 292 1072 292Q1088 292 1094 285Q1100 277 1100 268Q1100 261 1094 257Q1087 253 1077 250Q1066 248 1053 246Q1045 245 1039 243Q1037 247 1036 252Q1035 257 1035 261Z";
// A sheet far larger than any screen; the even-odd rule cuts the name out of it.
const SHEET_PATH = "M-20000 -20000H21149V20318H-20000Z";

const PHOTOS = [1, 2, 3, 4];

// Runs while the HTML is still being parsed, before React loads. It only touches
// attributes on <html>, so hydration is unaffected. Without JavaScript the
// attribute is never set and the loader stays hidden.
const LOADER_SCRIPT = `(function () {
  // Visitors tapping a link in a bio should see the links right away.
  if (/^\\/links\\/?$/.test(location.pathname)) return;
  var root = document.documentElement;
  var MIN = 900, MAX = 2500, EXIT = 900, GAP = 110;
  var start = performance.now();
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var ready = function (name) { root.setAttribute("data-ready-" + name, ""); };
  // Scheduled first, so an error below can never leave the loader covering the site.
  setTimeout(function () { root.removeAttribute("data-loading"); }, MAX + EXIT + 100);
  root.setAttribute("data-loading", "in");

  var dom = new Promise(function (r) {
    if (document.readyState !== "loading") r();
    else document.addEventListener("DOMContentLoaded", r, { once: true });
  });
  var fonts = dom
    .then(function () { return document.fonts && document.fonts.ready; })
    .then(function () { ready("fonts"); });

  var previous = Promise.resolve();
  document.querySelectorAll(".loader-photo").forEach(function (img, i) {
    var loaded = img.decode
      ? img.decode().catch(function () {})
      : new Promise(function (r) {
          if (img.complete) r();
          else img.onload = img.onerror = r;
        });
    previous = Promise.all([loaded, previous.then(function () { return wait(GAP); })])
      .then(function () { ready("photo-" + (i + 1)); });
  });

  var everything = Promise.all([fonts, previous, dom])
    .then(function () { ready("page"); })
    .then(function () { return wait(Math.max(350, MIN - (performance.now() - start))); });

  Promise.race([everything, wait(MAX)])
    .then(function () {
      root.setAttribute("data-loading", "out");
      return wait(EXIT);
    })
    .then(function () { root.removeAttribute("data-loading"); });
})();`;

export default function LoadingScreen() {
  return (
    <>
      <div className="loader" aria-hidden="true">
        <div className="loader-name">
          <div className="loader-photos">
            {PHOTOS.map((n) => (
              <div key={n} className="overflow-hidden">
                <img
                  src={`/loading/photo-${n}.webp`}
                  alt=""
                  width={440}
                  height={486}
                  className={`loader-photo loader-photo-${n}`}
                />
              </div>
            ))}
          </div>
          <svg viewBox="0 0 1149 318" className="loader-sheet">
            <path fillRule="evenodd" d={`${SHEET_PATH}${NAME_PATH}`} />
          </svg>
        </div>

        <div className="loader-steps">
          <LoaderStep name="fonts" bars={["fonts"]} />
          <LoaderStep name="photos" bars={PHOTOS.map((n) => `photo-${n}`)} />
          <LoaderStep name="page" bars={["page"]} />
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: LOADER_SCRIPT }} />
    </>
  );
}

function LoaderStep({ name, bars }: { name: string; bars: string[] }) {
  return (
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap justify-between gap-x-2">
        <span>{name}</span>
        <span className={`loader-ready loader-ready-${bars[bars.length - 1]}`}>
          ready
        </span>
      </div>
      <div className="mt-2 flex gap-1">
        {bars.map((bar) => (
          <div key={bar} className="h-[3px] flex-1 bg-border">
            <div className={`loader-bar loader-bar-${bar}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
