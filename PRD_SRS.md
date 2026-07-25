# PRD & SRS: WMSU Algoviz

## 1. Product Vision
*   **Elevator Pitch:** A simple frontend project aiming to aid 1st and 2nd-year students' code understanding by making C++ concepts, algorithms, and data structures visually interactive.
*   **Target Audience:** Lower-year college students (1st & 2nd years) studying basic programming, as well as reviewers.
*   **Success Metric:** Lightning fast load times and seamless playback of visualization steps.
*   **Production Backend:** Local Storage only (Frontend-focused V1).
*   **Offline Strategy:** 100% Offline via local JSON assets for algorithms and HydratedBloc for user settings.

## 2. Core Epics & User Stories
| Epic | User Story | Acceptance Criteria |
| :--- | :--- | :--- |
| Onboarding & Settings | As a student, I want to change the visual theme so that I can study with my preferred design. | - Must support multiple centralized UI design variants. - Must save preferences offline. |
| Visualization Playback | As a student, I want to play, pause, and step through code execution so that I can understand it at my own pace. | - Must have Play, Pause, Forward, Backward controls. - Must highlight the active line of code. |
| Curriculum Modules | As a student, I want to select different coding topics so that I can learn specific concepts like Variables or Sorting. | - Must load algorithm data from local JSON. - Must group algorithms into logical modules (Foundations, Data Structures, Algorithms). |

## 3. Feature Specifications

> ⚠️ CRITICAL: Each feature MUST follow this exact structure. The code generator parses these sections.

### Feature: settings
**Description:** Manages the user's design preferences and UI variants.

#### Entities

##### Entity: UserSettings
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| id | String | ✅ | Unique identifier |
| activeVariant | String | ✅ | The current UI design variant (centralized shadcn_flutter wrappers) |
| playbackSpeed | double | ✅ | Default speed multiplier for animations |

#### Use Cases
| Use Case | Input | Output | Description |
| :--- | :--- | :--- | :--- |
| GetSettings | none | UserSettings | Loads settings from local storage |
| UpdateSettings | UserSettings | void | Saves new settings to local storage |

#### Screens
| Screen | Description | Key Widgets |
| :--- | :--- | :--- |
| SettingsScreen | Allows user to toggle themes and animation speeds | BaseCard, BaseButton, ShadSlider |

#### BLoC Definition
| Component | Values |
| :--- | :--- |
| **Events** | LoadRequested, VariantChanged(String variant), SpeedChanged(double speed) |
| **States** | Initial, Loading, Loaded(UserSettings settings), Error(String message) |

---

### Feature: visualization
**Description:** The core engine that loads JSON algorithm data and renders the visual state and code side-by-side.

#### Entities

##### Entity: AlgorithmTopic
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| id | String | ✅ | Unique identifier (e.g., 'bubble_sort') |
| title | String | ✅ | Display name |
| codeSnippet | String | ✅ | The C++ code to display |
| frames | List<VisualFrame> | ✅ | The sequence of states for the animation |

##### Entity: VisualFrame
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| id | String | ✅ | Unique identifier |
| activeLine | int | ✅ | The line of code to highlight |
| description | String | ✅ | Plain English explanation of the step |
| memoryState | Map<String, dynamic> | ✅ | JSON map of variables and arrays to render |

#### Use Cases
| Use Case | Input | Output | Description |
| :--- | :--- | :--- | :--- |
| LoadAlgorithm | String | AlgorithmTopic | Reads the specific JSON file by ID and parses it |

#### Screens
| Screen | Description | Key Widgets |
| :--- | :--- | :--- |
| VisualizationScreen | Displays the code, visual nodes, and media controls | BaseCard, BaseButton |
| TopicListScreen | Grid/List of available algorithms to learn | BaseCard, BaseButton |

#### BLoC Definition
| Component | Values |
| :--- | :--- |
| **Events** | LoadTopicRequested(String id), PlayRequested, PauseRequested, StepForwardRequested, StepBackwardRequested |
| **States** | Initial, Loading, Loaded(AlgorithmTopic topic, int currentFrameIndex, bool isPlaying), Error(String message) |

## 4. Navigation Architecture

### Bottom Navigation
| Tab Label | Feature | Icon Hint |
| :--- | :--- | :--- |
| Topics | visualization | category |
| Settings | settings | settings |

### Sidebar (if applicable)
| Item Label | Feature | Icon Hint |
| :--- | :--- | :--- |
| Modules | visualization | library_books |
| Settings | settings | settings |

### Pre-Flow Screens
| Screen | Type | Notes |
| :--- | :--- | :--- |
| Splash | splash | 3 second animated WMSU logo |

## 5. Out of Scope (v1.0)
*   Quizzes for mastery enhancement.
*   Dynamic parsing/compiling of user-inputted C++ code (AST generation).
*   Cloud sync or online leaderboards.
