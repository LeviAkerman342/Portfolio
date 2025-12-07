export function Timeline() {
    const items = [
      { year: "2021", text: "Начал изучать C# и .NET" },
      { year: "2022", text: "Первый коммерческий проект" },
      { year: "2023", text: "Освоил React и Node.js" },
      { year: "2024", text: "Понял что Web не моё перешол на Flutter" },
      { year: "2025", text: "Типерь мобильный разработчик" },
    ];
  
    return (
      <section className="py-32">
        <h2 className="text-6xl text-center mb-20 bg-gradient-to-r from-accent to-accent-dark bg-clip-text text-transparent">Путь</h2>
        <div className="timeline">
          {items.map((item, i) => (
            <div key={i} className="tl-item">
              <div className="tl-content">
                <strong>{item.year}</strong>
                {item.text}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }