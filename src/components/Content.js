import React, { Component } from "react";
import "../style.css";

class Content extends Component {
  constructor(props) {
    super(props);
    this.state = {
      pinkClass: "",
      greenClass: "",
      isPinkActive: false,
      isGreenActive: false,
    };
  }

  handlePinkClick = () => {
    this.setState((prevState) => ({
      pinkClass: prevState.isPinkActive ? "highlight-selector" : "highlight-id",
      isPinkActive: !prevState.isPinkActive,
    }));
  };

  handleGreenClick = () => {
    this.setState((prevState) => ({
      greenClass: prevState.isGreenActive ? "highlight-id" : "highlight-selector",
      isGreenActive: !prevState.isGreenActive,
    }));
  };

  render() {
    return (
      <div>
        <h3>Мої хобі:</h3>
        <ul>
          <li>Фігурне катання</li>
          <li>Переглад серіалів</li>
          <li>Подорожі</li>
          <li>Читання</li>
          <li id="target-id-1" className={this.state.pinkClass} onClick={this.handlePinkClick}>Вивчення іноземних мов </li>
          <li id="target-selector-2" className={this.state.greenClass} onClick={this.handleGreenClick}>Хокей</li>
        </ul>

        <h3>Мої улюблені фільми:</h3>
        <ol>
          <li>Трилогія "Той, що біжить лабіринтом"</li>
          <li>"Формула 1"</li>
          <li>Серіал "Вовченя"</li>
          <li>BBC "Шерлок"</li>
        </ol>

        <p>Найвподобаніше місто: Відень, Австрія - Відень вражає своєю архітектурою та атмосферою. У самому серці міста стоїть собор Святого Штефана в готичному стилі, а поруч розташована велична Опера. Особливе враження справляють палаци — Шенбрунн та Бельведер. Дуже затишно гуляти вузькими вуличками старого міста. А ще Відень славиться своїми кав’ярнями, де можна відпочити після прогулянки і насолодитися знаменитим штруделем та віденською кавою.</p>
      </div>
    );
  }
}

export default Content;
