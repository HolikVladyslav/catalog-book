var _ReactRouterDOM = ReactRouterDOM,
    HashRouter = _ReactRouterDOM.HashRouter,
    Routes = _ReactRouterDOM.Routes,
    Route = _ReactRouterDOM.Route,
    Link = _ReactRouterDOM.Link;


var genreRoutes = [{ path: "/", name: "Усі книги" }, { path: "/category/scifi", name: "Фантастика" }, { path: "/category/fantasy", name: "Фентезі" }, { path: "/category/detective", name: "Детективи" }, { path: "/category/science", name: "Наука" }, { path: "/category/history", name: "Історія" }, { path: "/category/psychology", name: "Психологія" }, { path: "/category/classic", name: "Класика" }, { path: "/category/adventure", name: "Пригоди" }, { path: "/category/horror", name: "Жахи" }];

//Фільтрація залежно від маршруту
function CategoryFilter(props) {
    React.useEffect(function () {
        setCategory(props.name);
    }, [props.name]);
    return null;
}

//Маршрутизація
function CategoryRouter() {
    return React.createElement(
        HashRouter,
        null,
        React.createElement(
            "ul",
            null,
            genreRoutes.map(function (category) {
                return React.createElement(
                    "li",
                    { key: category.path },
                    React.createElement(
                        Link,
                        { to: category.path },
                        category.name
                    )
                );
            })
        ),
        React.createElement(
            Routes,
            null,
            genreRoutes.map(function (category) {
                return React.createElement(Route, {
                    key: category.path,
                    path: category.path,
                    element: React.createElement(CategoryFilter, { name: category.name })
                });
            }),
            React.createElement(Route, { path: "*", element: React.createElement(CategoryFilter, { name: "\u0423\u0441\u0456 \u043A\u043D\u0438\u0433\u0438" }) })
        )
    );
}

ReactDOM.createRoot(document.querySelector("#categoryRoot")).render(React.createElement(CategoryRouter, null));