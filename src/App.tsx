import { useState, useEffect } from 'react'
import './App.css'

type HistoryEntry = {
    id: number
    time: string
    ip: string
    message: string
    status: 'online' | 'offline' | 'error'
}

function App() {

    const [ipAddress, setIpAddress] = useState<string>('')
    const [connectionStatus, setConnectionStatus] =
        useState<'offline' | 'online' | 'error'>('offline')

    const [errorMessage, setErrorMessage] = useState<string>('')
    const [cycleCounter, setCycleCounter] = useState<number>(0)
    const [history, setHistory] = useState<HistoryEntry[]>([])
    //uptade the counter while PLC is online 
    useEffect(() => {
        if (connectionStatus === 'online') {
            const timer = setInterval(() => {
                setCycleCounter(count => count + 1)
            }, 1000)

            return () => clearInterval(timer)
        }
    }, [connectionStatus])
    //check if the IP address is valid
    function isValidIp(ip: string) {
        const parts = ip.split('.')

        if (parts.length !== 4) {
            return false
        }

        for (const part of parts) {
            if (part.length === 0 || part.length > 3) {
                return false
            }

            for (const character of part) {
                if (character < '0' || character > '9') {
                    return false
                }
            }

            const number = Number(part)

            if (number < 0 || number > 255) {
                return false
            }
        }

        return true
    }

    function addHistory(
        ip: string,
        message: string,
        status: 'online' | 'offline' | 'error'
    ) {
        const time = new Date().toLocaleTimeString('en-GB')

        setHistory(previous => {
            const id = previous.length > 0 ? previous[0].id + 1 : 1

            const entry: HistoryEntry = {
                id: id,
                time: time,
                ip: ip,
                message: message,
                status: status
            }
            //keep only the last 5 events
            return [entry, ...previous].slice(0, 5)
        })
    }

    function showError(ip: string, message: string) {
        setErrorMessage(message)
        setConnectionStatus('error')
        addHistory(ip, message, 'error')
    }
    //simulate the PLC connection
    function connectToPlc() {
        const ip = ipAddress.trim()

        if (ip === '') {
            showError('No IP entered', 'Please enter an IP address.')
        } else if (!isValidIp(ip)) {
            showError(ip, 'Invalid IP address.')
        } else if (ip === '192.168.1.166') {
            setErrorMessage('')
            setCycleCounter(0)
            setConnectionStatus('online')
            addHistory(ip, 'Connected', 'online')
        } else {
            showError(ip, 'Connection failed. Please check the IP address.')
        }
    }

    function disconnectPlc() {
        setConnectionStatus('offline')
        setErrorMessage('')
        addHistory(ipAddress.trim(), 'Disconnected', 'offline')
    }

    return (
        <div className="container">

            <div className="header">
                <h1>PLC Connection</h1>
                <p>PLC Control Panel</p>
            </div>

            <div className="panel">
                <h2>Connection Settings</h2>

                <label htmlFor="ip">PLC IP Address</label>

                <input
                    id="ip"
                    type="text"
                    placeholder="Enter IP address"
                    value={ipAddress}
                    onChange={(event) => {
                        setIpAddress(event.target.value)
                        setConnectionStatus('offline')
                        setErrorMessage('')
                    }}
                    disabled={connectionStatus === 'online'}
                />

                <div className="buttons">
                    <button
                        className="connect-button"
                        onClick={connectToPlc}
                        disabled={connectionStatus === 'online'}
                    >
                        Connect
                    </button>

                    <button
                        className="disconnect-button"
                        onClick={disconnectPlc}
                        disabled={connectionStatus !== 'online'}
                    >
                        Disconnect
                    </button>
                </div>
            </div>

            <div className="panel">
                <h2>Connection Status</h2>

                <div className="status" role="status">

                    <span className={'status-dot ' + connectionStatus}></span>

                    {connectionStatus === 'offline' && (
                        <p>PLC is offline</p>
                    )}

                    {connectionStatus === 'online' && (
                        <p>PLC is online</p>
                    )}

                    {connectionStatus === 'error' && (
                        <p>{errorMessage}</p>
                    )}

                </div>
            </div>

            {connectionStatus === 'online' && (
                <div className="panel">
                    <h2>Device Information</h2>

                    <div className="device-info">
                        <span>Operating State</span>
                        <span className="run-text">RUN</span>
                    </div>

                    <div className="device-info">
                        <span>Latency</span>
                        <span>4 ms</span>
                    </div>

                    <div className="device-info">
                        <span>Cycle Counter</span>
                        <span>{cycleCounter}</span>
                    </div>
                </div>
            )}

            <div className="panel">

                <div className="history-heading">
                    <h2>Connection History</h2>

                    <button
                        className="clear-button"
                        onClick={() => setHistory([])}
                        disabled={history.length === 0}
                    >
                        Clear History
                    </button>
                </div>

                {history.length === 0 && (
                    <p className="empty-history">No connection history yet.</p>
                )}

                {history.map(entry => (
                    <div className="history-item" key={entry.id}>

                        <span className="history-time">
                            {entry.time}
                        </span>

                        <div className="history-details">
                            <p>{entry.ip}</p>

                            <span className={'history-' + entry.status}>
                                {entry.message}
                            </span>
                        </div>

                    </div>
                ))}

            </div>

        </div>
    )
}

export default App