package csd230.lab1;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

// Test-only values: its own H2 database and a public test signing value (never use as a real secret)
@SpringBootTest(properties = {"spring.datasource.url=jdbc:h2:mem:notfoundtest;DB_CLOSE_DELAY=-1", "spring.datasource.username=sa", "spring.datasource.password=", "app.jwt.secret=cHVibGljLXRlc3Qtb25seXB1YmxpYy10ZXN0LW9ubHlwdWJsaWMtdGVzdC1vbmx5"})
@ActiveProfiles("render")
@AutoConfigureMockMvc(print = org.springframework.boot.webmvc.test.autoconfigure.MockMvcPrint.NONE)
class NotFoundResponseTests {

    @Autowired MockMvc mvc;

    // Every REST controller uses the same ResourceNotFoundException: 404 and the same message format
    @Test void missingItemsReturn404WithTheSameMessageFormat() throws Exception {
        String[][] cases = {
                {"books", "book"}, {"laptops", "laptop"}, {"magazines", "magazine"},
                {"discmags", "disc magazine"}, {"smartphones", "smartphone"}, {"tickets", "ticket"}
        };
        for (String[] c : cases) {
            mvc.perform(get("/api/rest/" + c[0] + "/999999").with(user("demo").roles("USER")))
                    .andExpect(status().isNotFound())
                    .andExpect(content().string("Could not find " + c[1] + " with ID: 999999"));
        }
    }
}
