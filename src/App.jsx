import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
	const [activeTab, setActiveTab] = useState('stopwatch');

	const [seconds, setSeconds] = useState(0);
	const [isRunning, setIsRunning] = useState(false);

	const [inputMinutes, setInputMinutes] = useState('');
	const [timeLeft, setTimeLeft] = useState(0);
	const [timerRunning, setTimerRunning] = useState(false);

	function startTimer() {
		if (timeLeft === 0 && inputMinutes) {
			setTimeLeft(Number(inputMinutes) * 60);
		}

		setTimerRunning(true);
	}

	function pauseTimer() {
		setTimerRunning(false);
	}

	function resetTimer() {
		setTimerRunning(false);
		setTimeLeft(0);
		setInputMinutes('');
	}

	function increaseMinutes() {
		setInputMinutes((prev) => String((Number(prev) || 0) + 1));
	}

	function decreaseMinutes() {
		setInputMinutes((prev) => String(Math.max((Number(prev) || 0) - 1, 0)));
	}

	function formatTimer() {
		const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0');
		const secs = String(timeLeft % 60).padStart(2, '0');

		return `${mins}:${secs}`;
	}

	function formatStopwatch() {
		const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
		const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
		const secs = String(seconds % 60).padStart(2, '0');

		return `${hrs}:${mins}:${secs}`;
	}

	useEffect(() => {
		let timer;

		if (timerRunning && timeLeft > 0) {
			timer = setInterval(() => {
				setTimeLeft((prev) => prev - 1);
			}, 1000);
		}

		if (timeLeft === 0) {
			setTimerRunning(false);
		}

		return () => clearInterval(timer);
	}, [timerRunning, timeLeft]);

	useEffect(() => {
		let interval;

		if (isRunning) {
			interval = setInterval(() => {
				setSeconds((prev) => prev + 1);
			}, 1000);
		}

		return () => clearInterval(interval);
	}, [isRunning]);

	return (
		<div className='app-container'>
			<div className='display-box'>
				{activeTab === 'stopwatch' ? (
					<div className='display-circle'>
						<h1>{formatStopwatch()}</h1>

						<div className='controls'>
							<button onClick={() => setIsRunning(true)}>Start</button>

							<button onClick={() => setIsRunning(false)}>Pause</button>

							<button
								onClick={() => {
									setIsRunning(false);
									setSeconds(0);
								}}>
								Reset
							</button>
						</div>
					</div>
				) : (
					<div className='display-circle'>
						<div className='timer-wrapper'>
							<input
								type='number'
								className='timer-input'
								placeholder='Enter minutes'
								value={inputMinutes}
								onChange={(e) => setInputMinutes(e.target.value)}
							/>

							<div className='spinner-buttons'>
								<button
									type='button'
									onClick={increaseMinutes}>
									▲
								</button>

								<button
									type='button'
									onClick={decreaseMinutes}>
									▼
								</button>
							</div>
						</div>

						<h1>{formatTimer()}</h1>

						<div className='controls'>
							<button onClick={startTimer}>Start</button>
							<button onClick={pauseTimer}>Pause</button>
							<button onClick={resetTimer}>Reset</button>
						</div>
					</div>
				)}
			</div>

			<div className='tabs-container'>
				<div
					className={`tab ${activeTab === 'stopwatch' ? 'active' : ''}`}
					onClick={() => setActiveTab('stopwatch')}>
					Stopwatch
				</div>

				<div
					className={`tab ${activeTab === 'timer' ? 'active' : ''}`}
					onClick={() => setActiveTab('timer')}>
					Timer
				</div>
			</div>
		</div>
	);
}

export default App;
