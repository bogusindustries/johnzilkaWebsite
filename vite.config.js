import restart from "vite-plugin-restart"//
import glsl from "vite-plugin-glsl"//

const isCodeSandbox = 'SANDBOX_URL' in process.env || 'CODESANDBOX_HOST' in process.env

export default {
    root: 'src/',
    publicDir: '../static/',
    base: './', // relative, so one build works on the Pages preview and the domain
    server:
    {
        host: true,
        open: !isCodeSandbox // Open if it's not a CodeSandbox
    },
    build:
    {
        outDir: '../dist',
        emptyOutDir: true,
        sourcemap: false,
        // rollup options to include html files?
        rollupOptions: {
            input : {
                main: 'src/index.html',
                about: 'src/about.html',
                animation: 'src/animation-3d.html',
                blog: 'src/blog.html',
                contact: 'src/contact.html',
                photography: 'src/photography.html',
                recipe: 'src/random-recipe.html',
                chickenCoop: 'src/chicken-coop.html',
                portfolio: 'src/portfolio-gallery.html',
                fourtyFiveNorth: 'src/45-north.html',
                beTheMatch: 'src/be-the-match.html',
                bestBuy: 'src/best-buy-nfl.html',
                cargill: 'src/cargill-app.html',
                ctc: 'src/ctc-dunk-tank.html',
                filmFest: 'src/film-fest.html',
                nuts: 'src/flavor-of-freshness.html',
                ghostbusters: 'src/ghostbusters.html',
                intrepid: 'src/intrepid-valve.html',
                laplace: 'src/laplace.html',
                lighthouse: 'src/lighthouse-mouse.html',
                mosaic: 'src/mosaic-valve.html',
                penditure: 'src/penditure.html',
                plunketts: 'src/pest-control.html',
                spongebob: 'src/spongebob-heropants.html',
                streetFigther: 'src/street-fighter.html',
                microsoft: 'src/suspicious-cargo.html',
                synchromed: 'src/synchromed.html',
                tilMOA: 'src/til-therapy.html',
                tonyHawk: 'src/tony-hawk-proskater.html',
                nebraska: 'src/trucks-and-bucks.html',
                vitalFlow: 'src/vital-flow.html',
                wipeout: 'src/wipeout.html'
            }
            
        }
    },
    plugins:
    [
        restart({ restart: [ '../static/**', ] }),
        glsl()
    ]
}