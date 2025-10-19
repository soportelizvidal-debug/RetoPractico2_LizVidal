const { Builder, By, until } = require('selenium-webdriver');

class WebDriverSimpleConfig {
    static getChromeOptions() {
        const { Options } = require('selenium-webdriver/chrome');
        let options = new Options();

        options.addArguments('--no-sandbox');
        options.addArguments('--disable-dev-shm-usage');
        options.addArguments('--window-size=1920,1080');
        // Asegúrate que NO usas '--headless' para visualizar la ventana al correr en modo gráfico
        // Si agregas '--headless', el navegador no se verá

        return options;
    }

    /**
     * Crea un driver Chrome conectado al Selenium Grid local
     * Si el grid está corriendo por Docker en localhost:4444,
     * Chrome se lanzará en el nodo del grid.
     */
    static async createDriver(browser = 'chrome') {
        const gridUrl = 'http://localhost:4444/wd/hub'; // URL estándar para Selenium Grid local
        let driver;

        try {
            driver = await new Builder()
                .forBrowser(browser)
                .setChromeOptions(this.getChromeOptions())
                .usingServer(gridUrl)
                .build();

            // Maximiza la ventana si el nodo lo permite
            await driver.manage().window().maximize();
            await driver.manage().setTimeouts({
                implicit: 15000,
                pageLoad: 30000,
            });

            return driver;
        } catch (error) {
            console.error(`Error creating Chrome driver:`, error.message);
            throw error;
        }
    }
}

module.exports = { WebDriverSimpleConfig, By, until };

