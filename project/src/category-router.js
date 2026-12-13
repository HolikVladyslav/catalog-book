const { HashRouter, Routes, Route, Link } = ReactRouterDOM;

const genreRoutes = [
    { path: "/", name: "Усі книги" },
    { path: "/category/scifi", name: "Фантастика" },
    { path: "/category/fantasy", name: "Фентезі" },
    { path: "/category/detective", name: "Детективи" },
    { path: "/category/science", name: "Наука" },
    { path: "/category/history", name: "Історія" },
    { path: "/category/psychology", name: "Психологія" },
    { path: "/category/classic", name: "Класика" },
    { path: "/category/adventure", name: "Пригоди" },
    { path: "/category/horror", name: "Жахи" }
];

//Фільтрація залежно від маршруту
function CategoryFilter(props) {
    React.useEffect(function() {
        setCategory(props.name);
    }, [props.name]);
    return null;
}

//Маршрутизація
function CategoryRouter() {
    return (
        <HashRouter>
            <ul>
                {genreRoutes.map(category =>
                    <li key={category.path}>
                        <Link to={category.path}>
                            {category.name}
                        </Link>
                    </li>
                )}
            </ul>
            <Routes>
                {genreRoutes.map(category =>
                    <Route
                        key={category.path}
                        path={category.path}
                        element={<CategoryFilter name={category.name} />}
                    />
                )}
                <Route path="*" element={<CategoryFilter name="Усі книги" />} />
            </Routes>
        </HashRouter>
    );
}

ReactDOM.createRoot(
    document.querySelector("#categoryRoot")
).render(<CategoryRouter />);