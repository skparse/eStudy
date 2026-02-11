---
title: Java Servlets and Applets
lastUpdated: 2024-02-10
---

# Java Servlets and Applets

**Java Servlets** are server-side components that handle HTTP requests and generate dynamic web content. **Java Applets** are client-side programs that run within web browsers (now largely deprecated). Both are important concepts for understanding Java web programming.

---

## Servlets vs Applets

```
SERVLETS vs APPLETS
====================

+------------------+          +------------------+
|     SERVLET      |          |      APPLET      |
+------------------+          +------------------+
| Runs on SERVER   |          | Runs on CLIENT   |
| Handles HTTP     |          | Runs in browser  |
| requests         |          | (deprecated)     |
| No UI            |          | Has GUI          |
| Full server      |          | Limited access   |
| access           |          | (sandbox)        |
+------------------+          +------------------+
        |                             |
        v                             v
+------------------+          +------------------+
|   Web Server     |          |   Web Browser    |
| (Tomcat, etc.)   |          | (with JVM)       |
+------------------+          +------------------+
```

---

## Part 1: Java Servlets

### Servlet Architecture

```
SERVLET REQUEST-RESPONSE CYCLE
===============================

     Client                    Server
    +------+                 +--------+
    |      |  HTTP Request   |        |
    |Browser|--------------->| Web    |
    |      |                 | Server |
    +------+                 |  |     |
                             |  v     |
                             |Servlet |
                             |Container
                             |  |     |
                             |  v     |
                             |Servlet |
                             |Instance|
                             |  |     |
    +------+                 |  |     |
    |      |  HTTP Response  |  |     |
    |Browser|<---------------|<-+     |
    |      |                 |        |
    +------+                 +--------+
```

### Servlet Lifecycle

```
SERVLET LIFECYCLE
==================

    +---------------+
    |   Loading     |  Server loads servlet class
    +---------------+
           |
           v
    +---------------+
    | Instantiation |  Create servlet instance
    +---------------+
           |
           v
    +---------------+
    |    init()     |  Initialize (called once)
    +---------------+
           |
           v
    +---------------+
    |   service()   |  Handle requests (called for each request)
    |  doGet()      |  --> Calls doGet() or doPost()
    |  doPost()     |
    +---------------+
           |
           v
    +---------------+
    |   destroy()   |  Cleanup (called once)
    +---------------+
```

### Basic Servlet Example

```java
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class HelloServlet extends HttpServlet {

    // Called once when servlet is loaded
    public void init() throws ServletException {
        System.out.println("Servlet initialized");
    }

    // Handle GET requests
    protected void doGet(HttpServletRequest request,
                        HttpServletResponse response)
            throws ServletException, IOException {

        // Set response content type
        response.setContentType("text/html");

        // Get output writer
        PrintWriter out = response.getWriter();

        // Generate HTML response
        out.println("<!DOCTYPE html>");
        out.println("<html>");
        out.println("<head><title>Hello Servlet</title></head>");
        out.println("<body>");
        out.println("<h1>Hello, World!</h1>");
        out.println("<p>This is a servlet response.</p>");
        out.println("</body>");
        out.println("</html>");
    }

    // Handle POST requests
    protected void doPost(HttpServletRequest request,
                         HttpServletResponse response)
            throws ServletException, IOException {
        doGet(request, response);  // Delegate to doGet
    }

    // Called once when servlet is unloaded
    public void destroy() {
        System.out.println("Servlet destroyed");
    }
}
```

### Servlet Configuration (web.xml)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<web-app xmlns="http://xmlns.jcp.org/xml/ns/javaee"
         version="4.0">

    <!-- Servlet definition -->
    <servlet>
        <servlet-name>HelloServlet</servlet-name>
        <servlet-class>com.example.HelloServlet</servlet-class>
        <init-param>
            <param-name>adminEmail</param-name>
            <param-value>admin@example.com</param-value>
        </init-param>
        <load-on-startup>1</load-on-startup>
    </servlet>

    <!-- URL mapping -->
    <servlet-mapping>
        <servlet-name>HelloServlet</servlet-name>
        <url-pattern>/hello</url-pattern>
    </servlet-mapping>

    <!-- Welcome file -->
    <welcome-file-list>
        <welcome-file>index.html</welcome-file>
    </welcome-file-list>

</web-app>
```

### Annotation-based Configuration (Servlet 3.0+)

```java
import javax.servlet.annotation.*;

@WebServlet(
    name = "HelloServlet",
    urlPatterns = {"/hello", "/greeting"},
    initParams = {
        @WebInitParam(name = "adminEmail", value = "admin@example.com")
    }
)
public class HelloServlet extends HttpServlet {
    // ... servlet code
}
```

---

### Request and Response Handling

```java
protected void doPost(HttpServletRequest request,
                     HttpServletResponse response)
        throws ServletException, IOException {

    // Getting request parameters
    String name = request.getParameter("name");
    String[] hobbies = request.getParameterValues("hobbies");

    // Getting request headers
    String userAgent = request.getHeader("User-Agent");
    String contentType = request.getContentType();

    // Getting other request info
    String method = request.getMethod();        // GET, POST, etc.
    String uri = request.getRequestURI();       // /app/hello
    String queryString = request.getQueryString();
    String remoteAddr = request.getRemoteAddr();

    // Setting response
    response.setContentType("text/html; charset=UTF-8");
    response.setStatus(HttpServletResponse.SC_OK);
    response.setHeader("Cache-Control", "no-cache");

    // Response output
    PrintWriter out = response.getWriter();
    out.println("<html><body>");
    out.println("<h1>Hello, " + name + "!</h1>");
    out.println("</body></html>");
}
```

---

### Session Management

```java
protected void doGet(HttpServletRequest request,
                    HttpServletResponse response)
        throws ServletException, IOException {

    // Get or create session
    HttpSession session = request.getSession();  // true by default
    HttpSession session2 = request.getSession(false);  // Returns null if none

    // Session attributes
    session.setAttribute("username", "john");
    String username = (String) session.getAttribute("username");
    session.removeAttribute("username");

    // Session info
    String sessionId = session.getId();
    long creationTime = session.getCreationTime();
    long lastAccessed = session.getLastAccessedTime();
    int maxInactive = session.getMaxInactiveInterval();

    // Set session timeout (seconds)
    session.setMaxInactiveInterval(1800);  // 30 minutes

    // Invalidate session (logout)
    session.invalidate();
}
```

### Cookies

```java
protected void doGet(HttpServletRequest request,
                    HttpServletResponse response)
        throws ServletException, IOException {

    // Create cookie
    Cookie cookie = new Cookie("user", "john");
    cookie.setMaxAge(60 * 60 * 24);  // 1 day in seconds
    cookie.setPath("/");
    cookie.setSecure(true);          // HTTPS only
    cookie.setHttpOnly(true);        // No JavaScript access
    response.addCookie(cookie);

    // Read cookies
    Cookie[] cookies = request.getCookies();
    if (cookies != null) {
        for (Cookie c : cookies) {
            String name = c.getName();
            String value = c.getValue();
            System.out.println(name + " = " + value);
        }
    }

    // Delete cookie
    Cookie deleteCookie = new Cookie("user", "");
    deleteCookie.setMaxAge(0);
    response.addCookie(deleteCookie);
}
```

---

### Request Dispatching

```java
protected void doGet(HttpServletRequest request,
                    HttpServletResponse response)
        throws ServletException, IOException {

    // Forward - server-side, same request
    // URL doesn't change in browser
    request.setAttribute("message", "Hello");
    RequestDispatcher dispatcher = request.getRequestDispatcher("/result.jsp");
    dispatcher.forward(request, response);

    // Include - include output of another resource
    RequestDispatcher dispatcher2 = request.getRequestDispatcher("/header.jsp");
    dispatcher2.include(request, response);

    // Redirect - client-side, new request
    // URL changes in browser
    response.sendRedirect("http://www.example.com/newpage");
}
```

### Forward vs Redirect

| Aspect | Forward | Redirect |
|--------|---------|----------|
| Side | Server-side | Client-side |
| Request | Same request | New request |
| URL | Doesn't change | Changes |
| Data sharing | Request attributes | URL parameters/Session |
| Speed | Faster | Slower (round trip) |
| Use case | Same application | Different application |

---

### Servlet Context

```java
public class MyServlet extends HttpServlet {

    public void init() throws ServletException {
        // Get servlet context
        ServletContext context = getServletContext();

        // Context parameters (from web.xml)
        String dbUrl = context.getInitParameter("dbUrl");

        // Set application-wide attribute
        context.setAttribute("appName", "MyApp");

        // Get real path
        String realPath = context.getRealPath("/WEB-INF/config.xml");

        // Get resource
        InputStream is = context.getResourceAsStream("/WEB-INF/data.txt");

        // Logging
        context.log("Application started");
    }
}
```

---

### Filters

```java
import javax.servlet.*;
import javax.servlet.annotation.*;
import java.io.*;

@WebFilter(urlPatterns = "/*")
public class LoggingFilter implements Filter {

    public void init(FilterConfig config) throws ServletException {
        System.out.println("Filter initialized");
    }

    public void doFilter(ServletRequest request,
                        ServletResponse response,
                        FilterChain chain)
            throws IOException, ServletException {

        // Pre-processing
        System.out.println("Request received: " +
            ((HttpServletRequest)request).getRequestURI());

        // Continue filter chain
        chain.doFilter(request, response);

        // Post-processing
        System.out.println("Response sent");
    }

    public void destroy() {
        System.out.println("Filter destroyed");
    }
}
```

---

## Part 2: Java Applets (Deprecated)

**Note**: Applets are deprecated since Java 9 and removed in Java 11. However, they may still appear in UGC-NET exams.

### Applet Lifecycle

```
APPLET LIFECYCLE
=================

    +---------------+
    |    init()     |  Called once when applet loads
    +---------------+
           |
           v
    +---------------+
    |    start()    |  Called when applet becomes visible
    +---------------+
           |
           v
    +---------------+
    |    paint()    |  Called to draw/redraw applet
    +---------------+
           |
           v
    +---------------+
    |    stop()     |  Called when applet becomes invisible
    +---------------+
           |
           v
    +---------------+
    |   destroy()   |  Called when applet is removed
    +---------------+
```

### Basic Applet Example

```java
import java.applet.Applet;
import java.awt.*;

public class HelloApplet extends Applet {

    String message;

    // Called once when applet is loaded
    public void init() {
        message = "Hello, Applet!";
        setBackground(Color.CYAN);
    }

    // Called when applet becomes visible
    public void start() {
        System.out.println("Applet started");
    }

    // Called to draw/redraw content
    public void paint(Graphics g) {
        g.setColor(Color.RED);
        g.setFont(new Font("Arial", Font.BOLD, 24));
        g.drawString(message, 50, 50);
        g.drawRect(40, 30, 200, 40);
    }

    // Called when applet becomes invisible
    public void stop() {
        System.out.println("Applet stopped");
    }

    // Called when applet is removed
    public void destroy() {
        System.out.println("Applet destroyed");
    }
}
```

### Embedding Applet in HTML

```html
<!-- Using <applet> tag (deprecated) -->
<applet code="HelloApplet.class"
        width="300"
        height="200"
        codebase="classes/">
    <param name="message" value="Welcome!">
    Your browser does not support applets.
</applet>

<!-- Using <object> tag -->
<object type="application/x-java-applet"
        width="300"
        height="200">
    <param name="code" value="HelloApplet.class">
    <param name="codebase" value="classes/">
    Your browser does not support Java.
</object>
```

### Applet with Parameters

```java
import java.applet.Applet;
import java.awt.*;

public class ParameterApplet extends Applet {

    String name;
    int fontSize;
    Color textColor;

    public void init() {
        // Get parameters from HTML
        name = getParameter("name");
        if (name == null) name = "Guest";

        String sizeStr = getParameter("fontSize");
        fontSize = (sizeStr != null) ? Integer.parseInt(sizeStr) : 16;

        String colorStr = getParameter("color");
        textColor = (colorStr != null) ? Color.decode(colorStr) : Color.BLACK;
    }

    public void paint(Graphics g) {
        g.setColor(textColor);
        g.setFont(new Font("Arial", Font.PLAIN, fontSize));
        g.drawString("Hello, " + name + "!", 20, 50);
    }
}
```

```html
<applet code="ParameterApplet.class" width="400" height="100">
    <param name="name" value="John">
    <param name="fontSize" value="24">
    <param name="color" value="#FF0000">
</applet>
```

### Applet Graphics

```java
import java.applet.Applet;
import java.awt.*;

public class GraphicsApplet extends Applet {

    public void paint(Graphics g) {
        // Lines
        g.drawLine(10, 10, 100, 10);

        // Rectangles
        g.drawRect(10, 20, 80, 40);       // Outline
        g.fillRect(100, 20, 80, 40);      // Filled

        // Rounded rectangles
        g.drawRoundRect(10, 70, 80, 40, 10, 10);
        g.fillRoundRect(100, 70, 80, 40, 10, 10);

        // Ovals and circles
        g.drawOval(10, 120, 80, 40);      // Oval
        g.fillOval(100, 120, 40, 40);     // Circle

        // Arcs
        g.drawArc(10, 170, 80, 80, 0, 90);
        g.fillArc(100, 170, 80, 80, 0, 180);

        // Polygons
        int[] xPoints = {200, 250, 300, 250};
        int[] yPoints = {10, 10, 50, 50};
        g.drawPolygon(xPoints, yPoints, 4);

        // Text
        g.setFont(new Font("Arial", Font.BOLD, 14));
        g.drawString("Graphics Demo", 200, 100);

        // Colors
        g.setColor(Color.RED);
        g.fillRect(200, 120, 50, 50);

        g.setColor(new Color(0, 128, 255));  // Custom RGB
        g.fillRect(260, 120, 50, 50);
    }
}
```

---

## Quick Reference Table

### Servlet Methods

| Method | When Called |
|--------|-------------|
| `init()` | Once when servlet loads |
| `service()` | For each request |
| `doGet()` | For GET requests |
| `doPost()` | For POST requests |
| `destroy()` | Once when servlet unloads |

### Applet Methods

| Method | When Called |
|--------|-------------|
| `init()` | Once when applet loads |
| `start()` | When applet becomes visible |
| `paint(Graphics g)` | To draw/redraw |
| `stop()` | When applet becomes invisible |
| `destroy()` | When applet is removed |

---

## Exam Tips

1. **Servlet Lifecycle**: init() -> service()/doGet()/doPost() -> destroy(). Know which methods are called once vs per-request.

2. **HttpServlet Methods**:
   - `doGet()`: Handle GET requests (data in URL)
   - `doPost()`: Handle POST requests (data in body)

3. **Session Management**:
   - `getSession()`: Get or create session
   - `getSession(false)`: Get existing or null
   - `invalidate()`: End session

4. **Forward vs Redirect**:
   - Forward: Same request, URL unchanged, faster
   - Redirect: New request, URL changes, slower

5. **Servlet Context vs Session vs Request**:
   - Context: Application-wide, shared by all users
   - Session: User-specific, persists across requests
   - Request: Single request only

6. **Applet Lifecycle**: init() -> start() -> paint() -> stop() -> destroy(). start() and stop() can be called multiple times.

7. **Applet Parameters**: Use `getParameter("name")` to read HTML param values.

8. **Cookies vs Sessions**:
   - Cookies: Stored on client, limited size, security concerns
   - Sessions: Stored on server, more secure, use session ID

9. **Filter Chain**: Filters process requests/responses before/after servlets. Use `chain.doFilter()` to continue.

10. **Applets are Deprecated**: Removed in Java 11, but know the concepts for exams. Modern alternatives include JavaFX, Swing, or web technologies.
