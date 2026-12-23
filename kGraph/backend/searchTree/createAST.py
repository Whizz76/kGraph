# from tree_sitter import Parser
# import tree_sitter_languages
# import os


# EXTENSIONS_TO_LANG_ID = {
#     ".py":"python",
#     ".js":"javascript",
#     ".c":"c",
#     ".tsx":"typescript",
#     ".cpp":"cpp",
#     ".java":"java",
#     ".cpp":"cpp",
#     ".c++":"cpp",
# }

# def is_supported_file(file_path:str)->bool:
#     _,ext = os.path.splitext(file_path.lower())
#     return ext in EXTENSIONS_TO_LANG_ID

# def parse_code_file(file_path: str, source_code: str) ->dict|None:
#     _,ext = os.path.splitext(file_path.lower())
#     lang_id = EXTENSIONS_TO_LANG_ID.get(ext)
    
#     if not lang_id:
#         return None
#     try:
#         language = tree_sitter_languages.get_language(lang_id)
#         parser = Parser(language)

#         tree = parser.parse(bytes(source_code,"utf-8"))
#         structures = {"classes":[],"functions":[],"imports":[]}

#         def traverse(node):
#             node_type = node.type

#             if "class" in node_type or "struct" in node_type:
#                 name_node = node.child_by_field_name("name")
#                 name = source_code[name_node.start_byte:name_node.end_byte] if name_node else "UnknownClass"
#                 structures["classes"].append(name)

#             elif "function" in node_type or "def" in node_type or "method" in node_type or node_type == "function_definition":
#                 name_node = node.child_by_field_name("name")
#                 name = source_code[name_node.start_byte:name_node.end_byte] if name_node else "UnknownFunction"
#                 structures["functions"].append(name)
            
#             elif "import" in node_type or "include" in node_type:
#                 structures["imports"].append(source_code[node.start_byte:node.end_byte].strip())
            
#             for child in node.children:
#                 traverse(child)

#         traverse(tree.root_node)
#         if structures["classes"] or structures["functions"] or structures["imports"]:
#             return {
#                 "language":lang_id,
#                 "meta":structures
#             }

#     except Exception as e:
#         print(f"Error parsing file {file_path}: {e}")
#         return None

#     return None
        

    
import os
from tree_sitter import Language, Parser

# Import modern individual language grammars
# Change this top initialization block in searchTree/createAST.py

import tree_sitter_python as tspython
import tree_sitter_javascript as tsjs
import tree_sitter_c as tsc
import tree_sitter_typescript as tsts   # Keep this import
import tree_sitter_cpp as tscpp
import tree_sitter_java as tsjava

LANGUAGES = {
    "python": Language(tspython.language()),
    "javascript": Language(tsjs.language()),
    "c": Language(tsc.language()),
    "cpp": Language(tscpp.language()),
    "java": Language(tsjava.language()),
    
    # FIX: Use the specific grammar bindings exposed by the package
    "typescript": Language(tsts.language_typescript()),
    "tsx": Language(tsts.language_tsx()),
}


EXTENSIONS_TO_LANG_ID = {
    ".py": "python",
    ".js": "javascript",
    ".jsx": "javascript",
    ".c": "c",
    ".ts": "typescript",
    ".tsx": "typescript",
    ".cpp": "cpp",
    ".cc": "cpp",
    ".cxx": "cpp",
    ".h": "c",
    ".hpp": "cpp",
    ".java": "java",
}

def is_supported_file(file_path: str) -> bool:
    _, ext = os.path.splitext(file_path.lower())
    return ext in EXTENSIONS_TO_LANG_ID

def parse_code_file(file_path: str, source_code: str) -> dict | None:
    _, ext = os.path.splitext(file_path.lower())
    lang_id = EXTENSIONS_TO_LANG_ID.get(ext)
    
    if not lang_id or lang_id not in LANGUAGES:
        return None
        
    try:
        # FIX: Instantiate the modern parser cleanly with zero arguments
        parser = Parser()
        # Bind the pre-compiled language target properties explicitly
        parser.language = LANGUAGES[lang_id]

        tree = parser.parse(bytes(source_code, "utf-8"))
        structures = {"classes": [], "functions": [], "imports": []}

        def traverse(node):
            node_type = node.type

            # --- Class / Struct Extraction ---
            if "class" in node_type or "struct" in node_type:
                name_node = node.child_by_field_name("name")
                if name_node:
                    name = source_code[name_node.start_byte:name_node.end_byte]
                    structures["classes"].append(name)
                elif node_type == "class_definition" or node_type == "class_declaration":
                    # Fallback structural checking if the language grammar omits field names
                    structures["classes"].append("Anonymous/UnknownClass")

            # --- Function / Method Extraction ---
            elif any(x in node_type for x in ["function", "def", "method"]) or node_type == "function_definition":
                name_node = node.child_by_field_name("name")
                if name_node:
                    name = source_code[name_node.start_byte:name_node.end_byte]
                    structures["functions"].append(name)
                elif node_type in ["function_definition", "method_declaration"]:
                    structures["functions"].append("Anonymous/UnknownFunction")
            
            # --- Import / Header Extraction ---
            elif "import" in node_type or "include" in node_type or node_type == "preproc_include":
                structures["imports"].append(source_code[node.start_byte:node.end_byte].strip())
            
            for child in node.children:
                traverse(child)

        traverse(tree.root_node)
        
        if structures["classes"] or structures["functions"] or structures["imports"]:
            return {
                "language": lang_id,
                "meta": structures
            }

    except Exception as e:
        print(f"Error parsing file {file_path}: {e}")
        return None

    return None
