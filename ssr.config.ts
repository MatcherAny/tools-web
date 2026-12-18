// import vitePluginSeoPrerender from "vite-plugin-seo-prerender";


import seoPrerender from "vite-plugin-seo-prerender";

export function seoperender(){
    return seoPrerender({
        // 生产构建的 SEO 预渲染需要 Chromium。Debian 上通过 PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium
        // 指定系统浏览器；root 下运行 Chromium 需要 --no-sandbox。
        puppeteer: {
            ...(process.env.PUPPETEER_EXECUTABLE_PATH
                ? { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH }
                : {}),
            args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
        },
        routes: [
            '/',
            '/timetran',
            '/md5',
            '/json',
            '/reg',
            '/unicode',
            '/wordcount',
            '/scaletran',
            '/signimage',
            '/randompassword',
            '/urlencode',
            '/ascii',
            '/nanoid',
            '/uuid',
            '/barrage',
            '/unit',
            '/qrcode',
            '/decision',
            '/morse',
            '/random',
            '/numbertochinese',
            '/diff',
            '/markdown',
            '/texttoimg',
            '/webinfo',
            '/bar',
            '/line',
            '/pie',
            '/scatter',
            '/coin',
            '/dice',
            '/textremoveduplicate',
            '/imgcut',
            '/httpstatuscode',
            '/jwt',
            '/htmlentity',
            '/colorpicker',
            '/asciiwordpic',
            '/jsforamt',
            '/htmlformat',
            '/cssformat',
            '/textedit',
            '/base64',
            '/baseconverter',
            '/storageconverter',
            '/hashcalculator',
            '/xmlformat',
            '/sqlformat',
            '/textreplace',
            '/textworkflow',
            '/emoji',
            '/wordfrequency',
            '/wordcloud',
            '/lottery',
            '/rockpaperscissors',
            '/wheel',
            '/imagecolorpicker',
            '/pomodoro',
            '/calculator',
            '/reactiontest',
            '/m3u8player',
            '/imagewatermark',
            '/colorpalette',
            '/about'
        ],
        // network: true,
        // removeStyle: true
    })
}
