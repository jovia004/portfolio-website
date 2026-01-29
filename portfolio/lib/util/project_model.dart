import 'package:portfolio/util/constants.dart';

class Project {
  const Project(this.number, this.name, this.role, this.desc, this.tools, this.action, this.link);

  final String number;
  final String name;
  final String role;
  final String desc;
  final List<Tool> tools;
  final String action;
  final String link;
}

class Tool {
  const Tool.selenium() : name = Texts.selenium, icon = Images.tool_selenium;
  const Tool.playwright() : name = Texts.playwright, icon = Images.tool_playwright;
  const Tool.postman() : name = Texts.postman, icon = Images.tool_postman;
  const Tool.java() : name = Texts.java, icon = Images.tool_java;
  const Tool.typescript() : name = Texts.typescript, icon = Images.tool_typescript;
  const Tool.cypress() : name = Texts.cypress, icon = Images.tool_cypress;
  const Tool.jmeter() : name = Texts.jmeter, icon = Images.tool_jmeter;
  const Tool.k6() : name = Texts.k6, icon = Images.tool_k6;
  const Tool.testng() : name = Texts.testng, icon = Images.tool_testng;
  const Tool.jenkins() : name = Texts.jenkins, icon = Images.tool_jenkins;
  const Tool.gitlab() : name = Texts.gitlab, icon = Images.tool_gitlab;
  const Tool.jira() : name = Texts.jira, icon = Images.tool_jira;
  const Tool.gcp() : name = Texts.gcp, icon = Images.tool_gcp;

  final String name;
  final String icon;
}

const allProjects = [
  Project('1', Texts.project_1_name, Texts.project_1_role, Texts.project_1_desc, [Tool.java(), Tool.testng(), Tool.postman(), Tool.jmeter()], '', ''),
  Project('2', Texts.project_2_name, Texts.project_2_role, Texts.project_2_desc, [Tool.typescript()], '', ''),
  Project('3', Texts.project_3_name, Texts.project_3_role, Texts.project_3_desc, [Tool.selenium(), Tool.java(), Tool.testng(), Tool.jenkins()], '', ''),
  Project('4', Texts.project_4_name, Texts.project_4_role, Texts.project_4_desc, [Tool.playwright(), Tool.k6(), Tool.gcp()], '', ''),
];
