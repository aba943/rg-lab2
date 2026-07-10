/**
 * Aplicación principal - Pokémon SPA
 * Gestiona el enrutamiento y estado global de la aplicación
 */

import { Router } from './modules/router.js';
import { StorageManager } from './modules/storage.js';
import { ThemeManager } from './modules/theme.js';
import { HomeView } from './views/home.js';
import { PokedexView } from './views/pokedex.js';
import { PokemonDetailView } from './views/pokemon-detail.js';
import { BattleView } from './views/battle.js';

/**
 * Estado global de la aplicación
 */
class App {
    constructor() {
        this.storage = new StorageManager();
        this.theme = new ThemeManager();
        this.router = new Router();
        this.currentView = null;
        
        // Registrar vistas
        this.registerRoutes();
        
        // Inicializar
        this.init();
    }
    
    /**
     * Registra las rutas de la aplicación
     */
    registerRoutes() {
        this.router.addRoute('/', () => new HomeView().render());
        this.router.addRoute('/pokedex', () => new PokedexView().render());
        this.router.addRoute('/pokemon/:id', (params) => new PokemonDetailView(params.id).render());
        this.router.addRoute('/battle', () => new BattleView().render());
    }
    
    /**
     * Inicializa la aplicación
     */
    init() {
        // Inicializar tema
        this.theme.init();
        
        // Escuchar cambios de ruta
        window.addEventListener('hashchange', () => this.router.handleRouteChange());
        
        // Evento del botón de tema oscuro
        document.getElementById('darkModeToggle').addEventListener('click', () => {
            this.theme.toggle();
        });
        
        // Cargar ruta inicial
        this.router.handleRouteChange();
        
        // Actualizar contador de capturados
        this.updateCapturedCount();
        
        // Escuchar cambios en el storage
        window.addEventListener('storage', () => {
            this.updateCapturedCount();
        });
    }
    
    /**
     * Actualiza el contador de Pokémon capturados en el header
     */
    updateCapturedCount() {
        const captured = this.storage.getCapturedCount();
        document.getElementById('capturedCount').innerHTML = `Capturados: <strong>${captured}</strong>`;
    }
}

/**
 * Instancia global de la aplicación
 */
window.app = new App();

export { App };
