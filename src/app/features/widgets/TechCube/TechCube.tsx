export function TechCube() {
    return (
      <section className="py-32">
        <h2 className="text-6xl text-center mb-20 bg-gradient-to-r from-accent to-accent-dark bg-clip-text text-transparent">Стек</h2>
        <div className="cube-container">
          <div className="cube">
            <div className="cube-face front" data-tech="C#">C#</div>
            <div className="cube-face back" data-tech="React">React</div>
            <div className="cube-face right" data-tech="Node.js">Node.js</div>
            <div className="cube-face left" data-tech="Flutter">Flutter</div>
            <div className="cube-face top" data-tech="Dart">Dart</div>
            <div className="cube-face bottom" data-tech="Godot">Godot</div>
          </div>
        </div>
      </section>
    );
  }