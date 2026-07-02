import java.sql.*;

public class JdbcInsert {

    public static void main(String[] args) {

       String url = "jdbc:mysql://localhost:3306/feedbackdb";
        String user = "root";
        String password = "";
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");

            try (Connection con = DriverManager.getConnection(url, user, password)) {
                Statement st = con.createStatement();
                
                st.executeUpdate("INSERT INTO employee VALUES (101,'Jenny',25,10000)");
                st.executeUpdate("INSERT INTO employee VALUES (102,'Jacky',30,20000)");
                st.executeUpdate("INSERT INTO employee VALUES (103,'Joe',20,40000)");
                st.executeUpdate("INSERT INTO employee VALUES (104,'John',40,80000)");
                st.executeUpdate("INSERT INTO employee VALUES (105,'Shameer',25,90000)");
                
                System.out.println("Records Inserted Successfully");
            }

        } catch(ClassNotFoundException | SQLException e) {
            System.out.println(e);
        }
    }
}