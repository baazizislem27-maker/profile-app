// App.js
import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor() {
    super();

    this.state = {
      persons: [
        {
          id: 1,
          fullName: "Kylian Mbappé",
          bio: "Professional football player.",
          profession: "Football Player",
          gender: "man",
          imgSrc:
            "https://icdn.football-espana.net/wp-content/uploads/2023/06/Kylian-Mbappe-PSG-042922-169.jpg",
        },

        {
          id: 2,
          fullName: "Erling Haaland",
          bio: "Manchester City striker.",
          profession: "Football Player",
          gender: "man",
          imgSrc:
            "https://th.bing.com/th/id/OIP.dEYdSTpLS4GQ3C_Fc-dUTAHaEK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
        },

        {
          id: 3,
          fullName: "Cristiano Ronaldo",
          bio: "Legendary Portuguese player.",
          profession: "Football Player",
          gender: "man",
          imgSrc:
            "https://imgcdn.stablediffusionweb.com/2025/8/25/f0b4526a-da63-45fe-828e-421a667789ad.jpg",
        },

        {
          id: 4,
          fullName: "Emma Watson",
          bio: "Famous actress and model.",
          profession: "Actress",
          gender: "woman",
          imgSrc:
            "https://cdn.aivoicelab.net/img/celebrity/emma_watson_big.webp",
        },

        {
          id: 5,
          fullName: "Zendaya",
          bio: "American actress and singer.",
          profession: "Actress",
          gender: "woman",
          imgSrc:
            "https://tse3.mm.bing.net/th/id/OIP.xoMm3T5eI6boRxybML6OjQHaLG?rs=1&pid=ImgDetMain&o=7&rm=3",
        },

        {
          id: 6,
          fullName: "Taylor Swift",
          bio: "World famous singer.",
          profession: "Singer",
          gender: "woman",
          imgSrc:
            "https://wallpaperbat.com/img/83653578-taylor-swift-concert-2023-wallpaper.jpg",
        },
      ],

      filter: "all",
      timeSinceMounted: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({
        timeSinceMounted: this.state.timeSinceMounted + 1,
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const filteredPersons =
      this.state.filter === "all"
        ? this.state.persons
        : this.state.persons.filter(
            (person) => person.gender === this.state.filter
          );

    return (
      <div className="App">
        <h1>Profile Cards</h1>

        <h3>
          Component mounted since:
          {this.state.timeSinceMounted} seconds
        </h3>

        <div className="buttons">
          <button
            onClick={() => this.setState({ filter: "all" })}
          >
            All
          </button>

          <button
            onClick={() => this.setState({ filter: "man" })}
          >
            Men
          </button>

          <button
            onClick={() => this.setState({ filter: "woman" })}
          >
            Women
          </button>
        </div>

        <div className="cards">
          {filteredPersons.map((person) => (
            <div className="card" key={person.id}>
              <img src={person.imgSrc} alt={person.fullName} />

              <h2>{person.fullName}</h2>

              <p>
                <strong>Profession:</strong>{" "}
                {person.profession}
              </p>

              <p>{person.bio}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default App;