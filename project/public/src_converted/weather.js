var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _possibleConstructorReturn(self, call) { if (!self) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return call && (typeof call === "object" || typeof call === "function") ? call : self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function, not " + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass; }

var cities = {
    "Київ": { latitude: 50.455, longitude: 30.524 },
    "Львів": { latitude: 49.838, longitude: 24.023 },
    "Одеса": { latitude: 46.486, longitude: 30.744 },
    "Харків": { latitude: 49.982, longitude: 36.255 },
    "Дніпро": { latitude: 48.467, longitude: 35.041 }
};
//відображення погоди на день
function WeatherDay(props) {
    var date = new Date(props.date + "T12:00:00");
    var max = Math.round(props.max);
    var min = Math.round(props.min);
    var day = date.toLocaleDateString("uk-UA", { weekday: "long" });
    if (props.index === 0) {
        day = "Сьогодні (" + day + ")";
    } else if (props.index === 1) {
        day = "Завтра (" + day + ")";
    }
    return React.createElement(
        "div",
        { className: "weatherDay" },
        React.createElement(
            "h3",
            null,
            day
        ),
        React.createElement(
            "p",
            null,
            "\u0414\u0435\u043D\u044C: ",
            max,
            " \xB0C"
        ),
        React.createElement(
            "p",
            null,
            "\u041D\u0456\u0447: ",
            min,
            " \xB0C"
        )
    );
}
//основний компонент погодного віджета

var Weather = function (_React$Component) {
    _inherits(Weather, _React$Component);

    function Weather(props) {
        _classCallCheck(this, Weather);

        var _this = _possibleConstructorReturn(this, (Weather.__proto__ || Object.getPrototypeOf(Weather)).call(this, props));

        _this.state = {
            city: "Київ",
            weather: null,
            isLoading: false,
            error: ""
        };

        _this.changeCity = _this.changeCity.bind(_this);
        return _this;
    }
    //завантаження погоди при відкритті сторінки


    _createClass(Weather, [{
        key: "componentDidMount",
        value: function componentDidMount() {
            this.loadWeather(cities[this.state.city]);
        }
        //вибір міста 

    }, {
        key: "changeCity",
        value: function changeCity(event) {
            var city = event.target.value;
            this.setState({ city: city });

            if (city === "location") {
                this.getLocation();
            } else {
                this.loadWeather(cities[city]);
            }
        }
        //отримання прогнозу через API

    }, {
        key: "loadWeather",
        value: function loadWeather(coordinates) {
            var _this2 = this;

            var latitude = coordinates.latitude;
            var longitude = coordinates.longitude;
            var url = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&daily=temperature_2m_max,temperature_2m_min" + "&timezone=auto&forecast_days=4";

            this.setState({
                isLoading: true,
                error: "",

                weather: null
            });

            fetch(url, { signal: AbortSignal.timeout(10000) }).then(function (response) {
                if (!response.ok) {
                    throw new Error();
                }
                return response.json();
            }).then(function (data) {
                _this2.setState({ weather: data.daily });
            }).catch(function () {
                _this2.setState({
                    error: "Не вдалося завантажити прогноз. Спробуйте пізніше."
                });
            }).finally(function () {
                _this2.setState({ isLoading: false });
            });
        }
        //інтерфейс

    }, {
        key: "render",
        value: function render() {
            var city = this.state.city;
            var weather = this.state.weather;
            var isLoading = this.state.isLoading;
            var error = this.state.error;
            var days = [];

            if (weather !== null) {
                for (var i = 0; i < weather.time.length; i++) {
                    days.push(React.createElement(WeatherDay, {
                        key: weather.time[i],
                        index: i,
                        date: weather.time[i],
                        max: weather.temperature_2m_max[i],
                        min: weather.temperature_2m_min[i]
                    }));
                }
            }
            return React.createElement(
                "div",
                null,
                React.createElement(
                    "h2",
                    null,
                    "\u041F\u043E\u0433\u043E\u0434\u0430"
                ),
                React.createElement(
                    "select",
                    { value: city,
                        onChange: this.changeCity,
                        disabled: isLoading },
                    React.createElement(
                        "option",
                        null,
                        "\u041A\u0438\u0457\u0432"
                    ),
                    React.createElement(
                        "option",
                        null,
                        "\u041B\u044C\u0432\u0456\u0432"
                    ),
                    React.createElement(
                        "option",
                        null,
                        "\u041E\u0434\u0435\u0441\u0430"
                    ),
                    React.createElement(
                        "option",
                        null,
                        "\u0425\u0430\u0440\u043A\u0456\u0432"
                    ),
                    React.createElement(
                        "option",
                        null,
                        "\u0414\u043D\u0456\u043F\u0440\u043E"
                    ),
                    React.createElement(
                        "option",
                        { value: "location" },
                        "\u041C\u043E\u0454 \u043C\u0456\u0441\u0446\u0435\u0437\u043D\u0430\u0445\u043E\u0434\u0436\u0435\u043D\u043D\u044F"
                    )
                ),
                isLoading && React.createElement(
                    "p",
                    null,
                    "\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F..."
                ),
                error && React.createElement(
                    "p",
                    { className: "weatherError" },
                    error
                ),
                days
            );
        }
        //визначення координат користувача за допомогою API

    }, {
        key: "getLocation",
        value: function getLocation() {
            var _this3 = this;

            this.setState({
                isLoading: true,
                error: "",
                weather: null
            });
            navigator.geolocation.getCurrentPosition(function (position) {
                _this3.loadWeather(position.coords);
            }, function () {
                _this3.setState({
                    error: "Не вдалося визначити місцезнаходження",
                    isLoading: false
                });
            }, { timeout: 10000 });
        }
    }]);

    return Weather;
}(React.Component);

var root = ReactDOM.createRoot(document.getElementById("weatherRoot"));
root.render(React.createElement(Weather, null));