class StopWatch extends React.Component {
  constructor(props) {
    super(props);
    this.state = { elapsed: 0, running: false };
    this.timer = null;
    this.startedAt = null;
    this.accumulated = 0;
    this.start = this.start.bind(this);
    this.stop = this.stop.bind(this);
    this.reset = this.reset.bind(this);
  }

  start() {
    if (this.timer !== null) return;
    this.startedAt = Date.now();
    this.timer = window.setInterval(() => {
      this.setState({ elapsed: this.accumulated + Date.now() - this.startedAt });
    }, 250);
    this.setState({ running: true });
  }

  stop() {
    if (this.timer === null) return;
    this.accumulated += Date.now() - this.startedAt;
    window.clearInterval(this.timer);
    this.timer = null;
    this.startedAt = null;
    this.setState({ elapsed: this.accumulated, running: false });
  }

  reset() {
    window.clearInterval(this.timer);
    this.timer = null;
    this.startedAt = null;
    this.accumulated = 0;
    this.setState({ elapsed: 0, running: false });
  }

  componentWillUnmount() {
    window.clearInterval(this.timer);
  }

  render() {
    return (
      <main className="stopwatch">
        <h1>Stopwatch</h1>
        <div className="display" role="timer">
          {Math.floor(this.state.elapsed / 1000)} s
        </div>
        <div className="controls">
          <button className="start" onClick={this.start} disabled={this.state.running}>
            Start
          </button>
          <button className="stop" onClick={this.stop} disabled={!this.state.running}>
            Stop
          </button>
          <button className="reset" onClick={this.reset}>Reset</button>
        </div>
      </main>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<StopWatch />);
