// Voice Assistant Demo App - Fixed Version
class VoiceAssistantApp {
    constructor() {
        this.isListening = false;
        this.isProcessing = false;
        this.currentCommandIndex = 0;
        this.currentTheme = 'light';
        
        // Voice commands with colorful responses
        this.voiceCommands = [
            {
                text: "What's the weather like today?", 
                intent: "weather_query", 
                confidence: 0.95, 
                response: "🌤️ Today looks beautiful! It's sunny with a high of 75°F and partly cloudy skies."
            },
            {
                text: "Set a timer for 5 minutes", 
                intent: "set_timer", 
                confidence: 0.92, 
                response: "⏰ Perfect! Timer set for 5 minutes. I'll notify you when it's done."
            },
            {
                text: "Play some music", 
                intent: "music_control", 
                confidence: 0.88, 
                response: "🎵 Playing your favorite playlist now. Enjoy the music!"
            },
            {
                text: "Tell me a joke", 
                intent: "entertainment", 
                confidence: 0.94, 
                response: "😄 Why don't scientists trust atoms? Because they make up everything!"
            },
            {
                text: "What time is it?", 
                intent: "time_query", 
                confidence: 0.91, 
                response: "🕐 It's currently 2:30 PM on Monday. Hope you're having a great day!"
            },
            {
                text: "Turn on the lights", 
                intent: "smart_home", 
                confidence: 0.89, 
                response: "💡 Turning on the lights in your room. All set!"
            },
            {
                text: "What's my schedule?", 
                intent: "calendar_query", 
                confidence: 0.87, 
                response: "📅 You have a meeting at 3 PM and dinner plans at 7 PM today."
            }
        ];

        // Performance metrics
        this.metrics = {
            wakeWordLatency: 45,
            asrLatency: 180,
            nluLatency: 35,
            ttsLatency: 250
        };

        this.init();
    }

    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        console.log('🚀 Setting up Voice Assistant...');
        this.initializeTheme();
        this.bindEvents();
        this.resetInterface();
        console.log('✅ Voice Assistant ready!');
    }

    initializeTheme() {
        // Set initial theme to light mode
        document.documentElement.setAttribute('data-color-scheme', 'light');
        this.currentTheme = 'light';
        
        // Update toggle states
        setTimeout(() => {
            const themeToggle = document.getElementById('themeToggle');
            const themeToggleSettings = document.getElementById('themeToggleSettings');
            
            if (themeToggle) {
                themeToggle.checked = false;
                console.log('🎨 Theme toggle initialized to light mode');
            }
            if (themeToggleSettings) {
                themeToggleSettings.checked = false;
            }
            
            this.updateThemeIcons(false);
        }, 100);
    }

    bindEvents() {
        console.log('🔗 Binding events...');
        
        // Wait a bit for DOM to be fully ready
        setTimeout(() => {
            this.bindMicrophoneEvents();
            this.bindThemeEvents();
            this.bindSettingsEvents();
            this.bindPerformanceEvents();
            this.bindVoiceSettings();
            this.bindCommandChips();
            this.bindKeyboardShortcuts();
        }, 200);
    }

    bindMicrophoneEvents() {
        const micButton = document.getElementById('micButton');
        if (micButton) {
            micButton.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('🎤 Microphone clicked');
                this.handleMicClick();
            });
            console.log('✅ Microphone events bound');
        } else {
            console.error('❌ Microphone button not found');
        }
    }

    bindThemeEvents() {
        const themeToggle = document.getElementById('themeToggle');
        const themeToggleSettings = document.getElementById('themeToggleSettings');
        
        if (themeToggle) {
            themeToggle.addEventListener('change', (e) => {
                console.log('🎨 Header theme toggle changed:', e.target.checked);
                this.toggleTheme(e.target.checked);
                if (themeToggleSettings) {
                    themeToggleSettings.checked = e.target.checked;
                }
            });
            console.log('✅ Header theme toggle bound');
        } else {
            console.error('❌ Header theme toggle not found');
        }
        
        if (themeToggleSettings) {
            themeToggleSettings.addEventListener('change', (e) => {
                console.log('🎨 Settings theme toggle changed:', e.target.checked);
                this.toggleTheme(e.target.checked);
                if (themeToggle) {
                    themeToggle.checked = e.target.checked;
                }
            });
            console.log('✅ Settings theme toggle bound');
        }
    }

    bindSettingsEvents() {
        const settingsBtn = document.getElementById('settingsBtn');
        const closeSettings = document.getElementById('closeSettings');
        const settingsOverlay = document.getElementById('settingsOverlay');

        if (settingsBtn) {
            settingsBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('⚙️ Settings button clicked');
                this.openSettings();
            });
            console.log('✅ Settings button bound');
        } else {
            console.error('❌ Settings button not found');
        }

        if (closeSettings) {
            closeSettings.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('❌ Close settings clicked');
                this.closeSettings();
            });
        }

        if (settingsOverlay) {
            settingsOverlay.addEventListener('click', () => {
                console.log('❌ Settings overlay clicked');
                this.closeSettings();
            });
        }
    }

    bindPerformanceEvents() {
        const performanceBtn = document.getElementById('performanceBtn');
        const closePerformance = document.getElementById('closePerformance');
        const performanceOverlay = document.getElementById('performanceOverlay');

        if (performanceBtn) {
            performanceBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('📊 Performance button clicked');
                this.openPerformanceModal();
            });
        }

        if (closePerformance) {
            closePerformance.addEventListener('click', (e) => {
                e.preventDefault();
                this.closePerformanceModal();
            });
        }

        if (performanceOverlay) {
            performanceOverlay.addEventListener('click', () => {
                this.closePerformanceModal();
            });
        }
    }

    bindVoiceSettings() {
        const wakeWordSelect = document.getElementById('wakeWordSelect');
        const languageSelect = document.getElementById('languageSelect');

        if (wakeWordSelect) {
            wakeWordSelect.addEventListener('change', (e) => {
                this.updateWakeWord(e.target.value);
            });
        }

        if (languageSelect) {
            languageSelect.addEventListener('change', (e) => {
                this.updateLanguage(e.target.value);
            });
        }
    }

    bindCommandChips() {
        const commandChips = document.querySelectorAll('.command-chip');
        commandChips.forEach((chip, index) => {
            chip.addEventListener('click', () => {
                if (!this.isListening && !this.isProcessing) {
                    console.log(`💡 Command chip ${index} clicked`);
                    this.handleMicClick();
                }
            });
        });
    }

    bindKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && !this.isTargetInput(e.target)) {
                e.preventDefault();
                if (!this.isProcessing) {
                    this.handleMicClick();
                }
            }
            
            if (e.code === 'Escape') {
                this.closeSettings();
                this.closePerformanceModal();
            }
        });
    }

    isTargetInput(target) {
        return target.matches('input, textarea, select, [contenteditable]');
    }

    resetInterface() {
        const transcriptText = document.getElementById('transcriptText');
        const responseText = document.getElementById('responseText');
        const statusText = document.getElementById('statusText');

        if (transcriptText) transcriptText.textContent = 'Your speech will appear here...';
        if (responseText) responseText.textContent = 'Response will appear here...';
        if (statusText) statusText.textContent = 'Ready to listen';

        this.updateStatusBadge('Ready');
    }

    async handleMicClick() {
        console.log('🎤 Handling mic click, processing:', this.isProcessing, 'listening:', this.isListening);
        
        if (this.isProcessing) return;

        if (!this.isListening) {
            await this.startListening();
        } else {
            this.stopListening();
        }
    }

    async startListening() {
        console.log('🎤 Starting to listen...');
        this.isListening = true;
        
        // Update UI
        this.updateMicButton('listening');
        this.updateStatusText('Listening...', 'listening');
        this.updateStatusBadge('Listening');
        this.showWaveform();
        this.clearContent();

        // Simulate listening duration (2-3 seconds)
        const listenTime = 2000 + Math.random() * 1000;
        
        setTimeout(() => {
            if (this.isListening) {
                this.processVoiceCommand();
            }
        }, listenTime);
    }

    stopListening() {
        console.log('⏹️ Stopping listening...');
        this.isListening = false;
        this.hideWaveform();
        this.updateMicButton('idle');
    }

    async processVoiceCommand() {
        console.log('🧠 Processing voice command...');
        this.isProcessing = true;
        this.stopListening();

        // Update UI to processing state
        this.updateMicButton('processing');
        this.updateStatusText('Processing...', 'processing');
        this.updateStatusBadge('Processing');

        // Get command
        const command = this.voiceCommands[this.currentCommandIndex];
        this.currentCommandIndex = (this.currentCommandIndex + 1) % this.voiceCommands.length;

        try {
            // Simulate ASR (Speech Recognition)
            console.log('📝 Simulating ASR...');
            await this.simulateASR(command.text);
            await this.wait(800);

            // Update to speaking state
            this.updateStatusText('Speaking...', 'speaking');
            this.updateStatusBadge('Speaking');

            // Simulate TTS (Text-to-Speech)
            console.log('🗣️ Simulating TTS...');
            await this.simulateTTS(command.response);

            // Update metrics
            this.updateMetrics();

        } catch (error) {
            console.error('❌ Error processing command:', error);
            this.updateStatusText('Error occurred', 'error');
        } finally {
            // Reset to ready state
            setTimeout(() => {
                this.updateMicButton('idle');
                this.updateStatusText('Ready to listen', 'ready');
                this.updateStatusBadge('Ready');
                this.isProcessing = false;
                console.log('✅ Voice processing complete');
            }, 1000);
        }
    }

    async simulateASR(text) {
        const transcriptElement = document.getElementById('transcriptText');
        if (!transcriptElement) {
            console.error('❌ Transcript element not found');
            return;
        }

        console.log('📝 Starting ASR simulation for:', text);
        transcriptElement.classList.add('typing');
        
        return new Promise(resolve => {
            let displayText = '';
            let i = 0;

            const typeInterval = setInterval(() => {
                if (i < text.length) {
                    displayText += text[i];
                    transcriptElement.textContent = displayText;
                    i++;
                } else {
                    transcriptElement.classList.remove('typing');
                    clearInterval(typeInterval);
                    console.log('✅ ASR simulation complete');
                    resolve();
                }
            }, 50); // Typing speed
        });
    }

    async simulateTTS(text) {
        const responseElement = document.getElementById('responseText');
        if (!responseElement) {
            console.error('❌ Response element not found');
            return;
        }

        console.log('🗣️ Starting TTS simulation for:', text);
        
        return new Promise(resolve => {
            let displayText = '';
            let i = 0;

            const typeInterval = setInterval(() => {
                if (i < text.length) {
                    displayText += text[i];
                    responseElement.textContent = displayText;
                    i++;
                } else {
                    clearInterval(typeInterval);
                    console.log('✅ TTS simulation complete');
                    resolve();
                }
            }, 30); // Faster typing for response
        });
    }

    updateMicButton(state) {
        const micButton = document.getElementById('micButton');
        if (!micButton) return;

        // Remove all state classes
        micButton.classList.remove('listening', 'processing');
        
        if (state === 'listening') {
            micButton.classList.add('listening');
        } else if (state === 'processing') {
            micButton.classList.add('processing');
        }
    }

    updateStatusText(text, state) {
        const statusText = document.getElementById('statusText');
        if (!statusText) return;

        statusText.textContent = text;
        
        // Remove all status classes from body
        document.body.classList.remove('status-listening', 'status-processing', 'status-speaking');
        
        if (state) {
            document.body.classList.add(`status-${state}`);
        }
    }

    updateStatusBadge(text) {
        const statusBadge = document.querySelector('.status-badge');
        if (statusBadge) {
            statusBadge.textContent = text;
        }
    }

    showWaveform() {
        const waveformContainer = document.getElementById('waveformContainer');
        const waveform = waveformContainer?.querySelector('.waveform');
        
        if (waveformContainer) {
            waveformContainer.classList.add('active');
        }
        if (waveform) {
            waveform.classList.add('active');
        }
    }

    hideWaveform() {
        const waveformContainer = document.getElementById('waveformContainer');
        const waveform = waveformContainer?.querySelector('.waveform');
        
        if (waveformContainer) {
            waveformContainer.classList.remove('active');
        }
        if (waveform) {
            waveform.classList.remove('active');
        }
    }

    clearContent() {
        const transcriptText = document.getElementById('transcriptText');
        const responseText = document.getElementById('responseText');

        if (transcriptText) transcriptText.textContent = '';
        if (responseText) responseText.textContent = '';
    }

    toggleTheme(isDark) {
        this.currentTheme = isDark ? 'dark' : 'light';
        document.documentElement.setAttribute('data-color-scheme', this.currentTheme);
        
        // Update theme toggle icons
        this.updateThemeIcons(isDark);
        
        console.log(`🎨 Theme switched to ${this.currentTheme} mode`);
    }

    updateThemeIcons(isDark) {
        const icons = document.querySelectorAll('.toggle-icon');
        icons.forEach(icon => {
            icon.textContent = isDark ? '☀️' : '🌙';
        });
    }

    openSettings() {
        console.log('⚙️ Opening settings panel');
        const settingsPanel = document.getElementById('settingsPanel');
        if (settingsPanel) {
            settingsPanel.classList.add('visible');
            console.log('✅ Settings panel opened');
        } else {
            console.error('❌ Settings panel not found');
        }
    }

    closeSettings() {
        console.log('❌ Closing settings panel');
        const settingsPanel = document.getElementById('settingsPanel');
        if (settingsPanel) {
            settingsPanel.classList.remove('visible');
        }
    }

    openPerformanceModal() {
        console.log('📊 Opening performance modal');
        const modal = document.getElementById('performanceModal');
        if (modal) {
            modal.classList.add('visible');
            this.updateMetrics(); // Refresh metrics when opening
        }
        this.closeSettings(); // Close settings when opening performance
    }

    closePerformanceModal() {
        console.log('❌ Closing performance modal');
        const modal = document.getElementById('performanceModal');
        if (modal) {
            modal.classList.remove('visible');
        }
    }

    updateWakeWord(wakeWord) {
        const hint = document.getElementById('wakeWordHint');
        if (hint) {
            hint.textContent = `Say "${wakeWord}" to start`;
            
            // Add animation
            hint.style.transform = 'scale(1.05)';
            setTimeout(() => {
                hint.style.transform = 'scale(1)';
            }, 200);
        }
        console.log(`🗣️ Wake word updated to: ${wakeWord}`);
    }

    updateLanguage(language) {
        console.log(`🌐 Language updated to: ${language}`);
        
        // Show temporary feedback
        const statusText = document.getElementById('statusText');
        if (statusText && !this.isProcessing && !this.isListening) {
            const originalText = statusText.textContent;
            statusText.textContent = `Language: ${language}`;
            setTimeout(() => {
                statusText.textContent = originalText;
            }, 2000);
        }
    }

    updateMetrics() {
        // Add some variation to make it realistic
        const variation = () => (Math.random() - 0.5) * 0.2; // ±10% variation
        
        const metrics = {
            wakeWordLatency: Math.max(30, Math.round(this.metrics.wakeWordLatency * (1 + variation()))),
            asrLatency: Math.max(120, Math.round(this.metrics.asrLatency * (1 + variation()))),
            nluLatency: Math.max(20, Math.round(this.metrics.nluLatency * (1 + variation()))),
            ttsLatency: Math.max(180, Math.round(this.metrics.ttsLatency * (1 + variation())))
        };

        // Update DOM elements
        const elements = {
            'wakeWordLatency': `${metrics.wakeWordLatency}ms`,
            'asrLatency': `${metrics.asrLatency}ms`,
            'nluLatency': `${metrics.nluLatency}ms`,
            'ttsLatency': `${metrics.ttsLatency}ms`
        };

        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        });
    }

    wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the app
let app;

// Ensure DOM is fully loaded before initializing
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

function initializeApp() {
    console.log('🚀 Initializing Voice Assistant Demo...');
    app = new VoiceAssistantApp();
    
    // Add some helpful console messages
    setTimeout(() => {
        console.log('✨ Voice Assistant Demo Ready!');
        console.log('💡 Tips:');
        console.log('  • Click the microphone or press spacebar to start');
        console.log('  • Toggle between light/dark themes');
        console.log('  • Check out the settings panel');
        console.log('  • View performance metrics in advanced settings');
    }, 1000);
}

// Global functions for debugging
window.voiceAssistant = {
    triggerDemo: () => {
        console.log('🎤 Triggering demo from console');
        return app?.handleMicClick();
    },
    toggleTheme: () => {
        const toggle = document.getElementById('themeToggle');
        if (toggle) {
            toggle.checked = !toggle.checked;
            toggle.dispatchEvent(new Event('change'));
        }
    },
    openSettings: () => {
        console.log('⚙️ Opening settings from console');
        return app?.openSettings();
    },
    showMetrics: () => {
        console.log('📊 Opening metrics from console');
        return app?.openPerformanceModal();
    }
};