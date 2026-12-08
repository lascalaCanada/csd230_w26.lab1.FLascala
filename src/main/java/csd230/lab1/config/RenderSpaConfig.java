package csd230.lab1.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.core.Ordered;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

// Only active in the cloud (render profile).
// A browser refresh on a React page asks Spring for that path, so these paths
// must return the React file index.html. API paths and missing files are NOT listed here.
@Configuration
@Profile("render")
public class RenderSpaConfig implements WebMvcConfigurer {

    // The React pages of this app (see the routes in frontend/src/App.jsx)
    public static final String[] DOCUMENT_PATHS = {
            "/", "/inventory", "/add", "/magazines", "/laptops", "/laptops/add", "/login", "/cart"
    };

    @Override
    public void addViewControllers(ViewControllerRegistry registry) {
        // Highest priority, so these paths win over the normal MVC pages
        registry.setOrder(Ordered.HIGHEST_PRECEDENCE);
        for (String path : DOCUMENT_PATHS) {
            registry.addViewController(path).setViewName("forward:/index.html");
        }
    }
}
