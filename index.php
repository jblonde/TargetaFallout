<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VAULT-13 Terminal</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

            <div id="boot-screen">

                <pre id="boot-log"></pre>

                    <div class="boot-bar">
                        <div id="boot-progress"></div>
                    </div>

                    <div id="boot-percent">
                        0%
                    </div>

            </div>

    <div class="crt"></div>
        <div id="main-content">
    <div class="container">

        <!-- PANEL IZQUIERDO -->

        <aside class="status-panel">

            <h2>VAULT STATUS</h2>

                <div class="monitor">

                    <div class="monitor-header">
                        <span>REACTOR OUTPUT</span>
                        <span id="reactor-value">90%</span>
                    </div>

                    <div class="meter">
                        <div class="meter-fill reactor" id="reactor-bar"></div>
                    </div>

                </div>

                <div class="monitor">

                        <div class="monitor-header">
                            <span>OXYGEN LEVEL</span>
                            <span id="oxygen-value">89%</span>
                        </div>

                        <div class="meter">
                            <div class="meter-fill oxygen" id="oxygen-bar"></div>
                        </div>

                </div>

                <div class="monitor">

                        <div class="monitor-header">
                            <span>WATER RESERVES</span>
                            <span id="water-value">75%</span>
                        </div>

                    <div class="meter">
                        <div class="meter-fill water" id="water-bar"></div>
                    </div>

                </div>

                <div class="monitor">

                    <div class="monitor-header">
                        <span>SECURITY</span>
                        <span id="security-value">100%</span>
                    </div>

                    <div class="meter">
                        <div class="meter-fill security" id="security-bar"></div>
                    </div>

                </div>
            <div class="separator"></div>

            <h3>RADIATION</h3>

            <div class="bar">
                <div class="fill"></div>
            </div>

            <p class="small-text">
                LEVEL: LOW
            </p>

        </aside>

        <!-- TERMINAL -->

        <main class="terminal">
                    <div class="vault-door">

                        <div class="vault-ring"></div>

                        <div class="vault-center">
                            <div class="vault-number">
                                13
                            </div>  
                        </div>

                        <div class="spoke spoke-1"></div>
                        <div class="spoke spoke-2"></div>
                        <div class="spoke spoke-3"></div>
                        <div class="spoke spoke-4"></div>

                    </div>

            <div class="top-bar">

                <div class="led"></div>

                <span>VAULT-TEC INDUSTRIES</span>

                <span class="date">
                    DAY 27841 AFTER IMPACT
                </span>

            </div>

            <div class="header">

                <h1>VAULT-13 TERMINAL</h1>

                <div class="system-message">
                    > RADIO NETWORK READY
                </div>

            </div>

            <form>


                <label>AGENT ID</label>
                <input type="text">

                <label>RADIO FREQUENCY</label>
                <input type="text">

                <label>TRANSMISSION</label>
                <textarea rows="5"></textarea>

                <button type="submit">
                    INITIATE CONTACT
                </button>

            </form>
                <div id="vault-status"></div>
        </main>

    </div>
    </div>

    <script src="script.js"></script>
</body>
</html>