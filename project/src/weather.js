const cities = {
    "Київ": { latitude: 50.455, longitude: 30.524 },
    "Львів": { latitude: 49.838, longitude: 24.023 },
    "Одеса": { latitude: 46.486, longitude: 30.744 },
    "Харків": { latitude: 49.982, longitude: 36.255 },
    "Дніпро": { latitude: 48.467, longitude: 35.041 }
};
//відображення погоди на день
function WeatherDay(props) {
    const date = new Date(props.date + "T12:00:00");
    const max = Math.round(props.max);
    const min = Math.round(props.min);
    let day = date.toLocaleDateString("uk-UA", { weekday: "long" });
    if (props.index === 0) {
        day = "Сьогодні (" + day + ")";
    } else if (props.index === 1) {
        day = "Завтра (" + day + ")";
    }
    return (
        <div className="weatherDay">
            <h3>{day}</h3>
            <p>День: {max} °C</p>
            <p>Ніч: {min} °C</p>
        </div>
    );
}
//основний компонент погодного віджета
class Weather extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            city: "Київ",
            weather: null,
            isLoading: false,
            error: ""
        };

        this.changeCity = this.changeCity.bind(this);
    }
    //завантаження погоди при відкритті сторінки
    componentDidMount() {
        this.loadWeather(cities[this.state.city]);
    }
    //вибір міста 
    changeCity(event) {
        const city = event.target.value;
        this.setState({ city: city });

        if (city === "location") {
            this.getLocation();
        } else {
            this.loadWeather(cities[city]);
        }
    }
    //отримання прогнозу через API
    loadWeather(coordinates) {
        const latitude = coordinates.latitude;
        const longitude = coordinates.longitude;
        const url = "https://api.open-meteo.com/v1/forecast?latitude="
            + latitude + "&longitude=" + longitude
            + "&daily=temperature_2m_max,temperature_2m_min"
            + "&timezone=auto&forecast_days=4";

        this.setState({
            isLoading: true,
            error: "",

            weather: null
        });

        fetch(url, { signal: AbortSignal.timeout(10000) })
            .then(response => {
                if (!response.ok) {
                    throw new Error();
                }
                return response.json();
            })
            .then(data => {
                this.setState({ weather: data.daily });
            })
            .catch(() => {
                this.setState({
                    error: "Не вдалося завантажити прогноз. Спробуйте пізніше.",
                });
            })
            .finally(() => {
                this.setState({ isLoading: false });
            });
    }
    //інтерфейс
    render() {
        const city = this.state.city;
        const weather = this.state.weather;
        const isLoading = this.state.isLoading;
        const error = this.state.error;
        const days = [];

        if (weather !== null) {
            for (let i = 0; i < weather.time.length; i++) {
                days.push(
                    <WeatherDay
                        key={weather.time[i]}
                        index={i}
                        date={weather.time[i]}
                        max={weather.temperature_2m_max[i]}
                        min={weather.temperature_2m_min[i]}
                    />
                );
            }
        }
        return (
            <div>
                <h2>Погода</h2>
                <select value={city}
                        onChange={this.changeCity}
                        disabled={isLoading}>
                    <option>Київ</option>
                    <option>Львів</option>
                    <option>Одеса</option>
                    <option>Харків</option>
                    <option>Дніпро</option>
                    <option value="location">Моє місцезнаходження</option>
                </select>
                {isLoading && <p>Завантаження...</p>}
                {error && <p className="weatherError">{error}</p>}

                {days}
            </div>
        );
    }
    //визначення координат користувача за допомогою API
    getLocation() {
        this.setState({
            isLoading: true,
            error: "",
            weather: null
        });
        navigator.geolocation.getCurrentPosition(
            position => {
                this.loadWeather(position.coords);
            },
            () => {
                this.setState({
                    error: "Не вдалося визначити місцезнаходження",
                    isLoading: false
                });
            },
            { timeout: 10000 }
        );
    }
  
}



const root = ReactDOM.createRoot(document.getElementById("weatherRoot"));
root.render(<Weather />);