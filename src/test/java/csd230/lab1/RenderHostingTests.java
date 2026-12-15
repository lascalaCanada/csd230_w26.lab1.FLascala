package csd230.lab1;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

// Test-only values: its own H2 database and a public test signing value (never use as a real secret)
@SpringBootTest(properties = {"spring.datasource.url=jdbc:h2:mem:hostingtest;DB_CLOSE_DELAY=-1", "spring.datasource.username=sa", "spring.datasource.password=", "app.jwt.secret=cHVibGljLXRlc3Qtb25seXB1YmxpYy10ZXN0LW9ubHlwdWJsaWMtdGVzdC1vbmx5"})
@ActiveProfiles("render")
@AutoConfigureMockMvc(print = org.springframework.boot.webmvc.test.autoconfigure.MockMvcPrint.NONE)
class RenderHostingTests {

    @Autowired MockMvc mvc;

    // The React pages return index.html (GET and HEAD); the old MVC pages and the API stay protected
    @Test void reactPagesForwardWithoutReplacingMvcOrApi() throws Exception {
        for (String p : new String[]{"/", "/inventory", "/add", "/magazines", "/laptops", "/laptops/add", "/login", "/cart"}) {
            mvc.perform(get(p)).andExpect(status().isOk()).andExpect(forwardedUrl("/index.html"));
            mvc.perform(head(p)).andExpect(status().isOk()).andExpect(forwardedUrl("/index.html"));
        }
        mvc.perform(get("/login").param("reauth", "true")).andExpect(status().isOk()).andExpect(forwardedUrl("/index.html"));
        mvc.perform(get("/books")).andExpect(status().is3xxRedirection()).andExpect(redirectedUrl("/login"));
        mvc.perform(post("/inventory")).andExpect(status().isForbidden());
    }

    // The API is protected: no login gives 401, a USER can read, a USER cannot write
    @Test void apiStaysProtected() throws Exception {
        mvc.perform(get("/api/rest/books")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/rest/laptops")).andExpect(status().isUnauthorized());
        mvc.perform(post("/api/rest/books")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/rest/unknown")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/rest/books").with(user("demo").roles("USER"))).andExpect(status().isOk());
        mvc.perform(post("/api/rest/books").with(user("demo").roles("USER"))).andExpect(status().isForbidden());
    }

    // A missing file stays missing (not the React page) and the H2 console is blocked
    @Test void missingFilesAndH2ConsoleAreNotServed() throws Exception {
        mvc.perform(get("/assets/missing.js")).andExpect(status().isNotFound());
        mvc.perform(get("/h2-console")).andExpect(result ->
                assertTrue(result.getResponse().getStatus() >= 300, "the H2 console must not be open"));
    }
}
