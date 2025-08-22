Feature: Login functionality

  @login
  Scenario Outline: Successful login using CSV credentials
    Given Student access the URL given
    When I enter "<username>" and "<password>"
    Then I should be logged in successfully

    Examples:
      | username                 | password |
      | ucampuspt4025@utp.edu.my | p@ssw0rd |
      | ucampuspt4001@utp.edu.my | p@ssw0rd |
      | ucampuspt4002@utp.edu.my | p@ssw0rd |
      | ucampuspt4003@utp.edu.my | p@ssw0rd |
      | ucampuspt4004@utp.edu.my | p@ssw0rd |
      | ucampuspt4005@utp.edu.my | p@ssw0rd |
      | ucampuspt4006@utp.edu.my | p@ssw0rd |
      | ucampuspt4007@utp.edu.my | p@ssw0rd |
      | ucampuspt4008@utp.edu.my | p@ssw0rd |
      | ucampuspt4009@utp.edu.my | p@ssw0rd |
