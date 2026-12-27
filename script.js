class StopWatch extends React.Component {
  constructor(props) {
    super(props);
    this.state = { timePassedInMilliSeconds: 0 };
    this.timer = null;

    this.start = this.start.bind(this);
    this.stop = this.stop.bind(this);
    this.reset = this.reset.bind(this);
  }

  start() {
    if (this.timer !== null) {
      return;
    }

    let startTime = Date.now();

    this.timer = window.setInterval(() => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;

      this.setState(previousState => ({
        timePassedInMilliSeconds: previousState.timePassedInMilliSeconds + elapsed
      }));

      startTime = currentTime;
    }, 250);
  }

  stop() {
    window.clearInterval(this.timer);
    this.timer = null;
  }

  reset() {
    this.stop();
    this.setState({ timePassedInMilliSeconds: 0 });
  }

  componentWillUnmount() {
    this.stop();
  }

  render() {
    return (
      <main className="stopwatch">
        <h1>Stopwatch</h1>
        <div className="display" role="timer">
          {Math.floor(this.state.timePassedInMilliSeconds / 1000)} s
        </div>
        <div className="controls">
          <button className="start" onClick={this.start}>Start</button>
          <button className="stop" onClick={this.stop}>Stop</button>
          <button className="reset" onClick={this.reset}>Reset</button>
        </div>
      </main>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<StopWatch />);
