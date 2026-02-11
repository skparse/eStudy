---
title: "Version Control"
lastUpdated: "2024-02-10"
---

# Version Control Systems

Version Control (also known as Source Control or Revision Control) is a system that records changes to files over time, enabling you to recall specific versions later. It is a fundamental component of Software Configuration Management.

---

## What is Version Control?

Version control systems track modifications to source code, documents, and other files, maintaining a complete history of changes.

### Basic Concept

```
+----------+     +----------+     +----------+     +----------+
| Version  |---->| Version  |---->| Version  |---->| Version  |
|   1.0    |     |   1.1    |     |   1.2    |     |   2.0    |
+----------+     +----------+     +----------+     +----------+
     |               |                |                |
   Initial        Bug Fix        New Feature       Major
   Release                                         Release
```

---

## Why Version Control?

### Key Benefits

| Benefit | Description |
|---------|-------------|
| **History** | Complete record of all changes |
| **Collaboration** | Multiple developers work simultaneously |
| **Backup** | Recovery from mistakes or data loss |
| **Branching** | Parallel development streams |
| **Traceability** | Link changes to requirements/bugs |
| **Auditing** | Who changed what and when |

### Without Version Control

```
project_final.zip
project_final_v2.zip
project_final_v2_FIXED.zip
project_final_v2_FIXED_REALLY.zip
project_final_FINAL.zip
```

### With Version Control

```
commit abc123: "Fix login bug"
commit def456: "Add user registration"
commit ghi789: "Update payment module"
commit jkl012: "Release v2.0"
```

---

## Types of Version Control Systems

### 1. Local Version Control

```
+----------------------------------+
|          Local Computer          |
|                                  |
|  +-----------+    +-----------+  |
|  | Working   |    | Version   |  |
|  | Directory |<-->| Database  |  |
|  +-----------+    +-----------+  |
|                                  |
+----------------------------------+
```

**Examples**: RCS, SCCS
**Limitation**: No collaboration support

### 2. Centralized Version Control (CVCS)

```
                +------------------+
                |   Central Server |
                |  +------------+  |
                |  | Repository |  |
                |  +-----+------+  |
                +--------+---------+
                         |
         +---------------+---------------+
         |               |               |
+--------+----+  +-------+-----+  +------+------+
| Developer 1 |  | Developer 2 |  | Developer 3 |
|  (Working   |  |  (Working   |  |  (Working   |
|   Copy)     |  |   Copy)     |  |   Copy)     |
+-------------+  +-------------+  +-------------+
```

**Examples**: CVS, SVN (Subversion), Perforce
**Advantage**: Single source of truth
**Disadvantage**: Single point of failure

### 3. Distributed Version Control (DVCS)

```
                +------------------+
                |   Remote Server  |
                |  +------------+  |
                |  | Repository |  |
                |  +------------+  |
                +--------+---------+
                         |
         +---------------+---------------+
         |               |               |
+--------+----+  +-------+-----+  +------+------+
| Developer 1 |  | Developer 2 |  | Developer 3 |
| +---------+ |  | +---------+ |  | +---------+ |
| | Local   | |  | | Local   | |  | | Local   | |
| | Repo    | |  | | Repo    | |  | | Repo    | |
| +---------+ |  | +---------+ |  | +---------+ |
| | Working | |  | | Working | |  | | Working | |
| | Dir     | |  | | Dir     | |  | | Dir     | |
| +---------+ |  | +---------+ |  | +---------+ |
+-------------+  +-------------+  +-------------+
```

**Examples**: Git, Mercurial, Bazaar
**Advantage**: Full repository on each machine
**Disadvantage**: More complex to understand

---

## Comparison of VCS Types

| Feature | Local | Centralized | Distributed |
|---------|-------|-------------|-------------|
| **Collaboration** | No | Yes | Yes |
| **Offline Work** | Yes | Limited | Full |
| **Speed** | Fast | Network dependent | Fast (local) |
| **Backup** | None | Server only | Every clone |
| **Branching** | Basic | Moderate | Excellent |
| **Learning Curve** | Low | Medium | Higher |

---

## Key Version Control Concepts

### Repository

A repository (repo) is a database storing all files and their history.

```
Repository Structure:
+------------------+
|    Repository    |
+------------------+
|  /project        |
|    /src          |
|      main.c      |
|      utils.c     |
|    /docs         |
|      readme.txt  |
|    /tests        |
|      test.c      |
|  .git/ (or .svn/)|
|    objects/      |
|    refs/         |
|    config        |
+------------------+
```

### Working Copy

The local directory where you make changes.

### Commit

A snapshot of changes saved to the repository.

```
Commit Structure:
+------------------+
|     Commit       |
+------------------+
| ID: abc123       |
| Author: John Doe |
| Date: 2024-02-10 |
| Message: "Fix    |
|   login bug"     |
| Parent: xyz789   |
| Changes:         |
|  - login.c (+5)  |
|  - auth.c (-3)   |
+------------------+
```

### Branch

A parallel line of development.

```
        main
          |
     +----+----+
     |         |
  feature    bugfix
     |         |
   (dev)    (quick fix)
     |         |
     +----+----+
          |
        merge
```

### Merge

Combining changes from different branches.

### Tag

A named reference to a specific commit (usually for releases).

---

## Git: The Most Popular VCS

### Git Architecture

```
+-----------------+     +-----------------+     +-----------------+
|   Working       |---->|   Staging       |---->|   Local         |
|   Directory     |     |   Area (Index)  |     |   Repository    |
|                 |<----|                 |<----|                 |
+-----------------+     +-----------------+     +-----------------+
                                                        |
                                                        v
                                               +-----------------+
                                               |   Remote        |
                                               |   Repository    |
                                               +-----------------+
```

### Basic Git Commands

| Command | Purpose |
|---------|---------|
| `git init` | Initialize a new repository |
| `git clone` | Copy a remote repository |
| `git add` | Stage changes for commit |
| `git commit` | Save staged changes |
| `git push` | Upload to remote |
| `git pull` | Download from remote |
| `git branch` | Manage branches |
| `git merge` | Combine branches |
| `git log` | View history |
| `git diff` | View changes |

### Git Workflow

```
1. Clone/Init Repository
         |
         v
2. Create Branch
         |
         v
3. Make Changes (Edit files)
         |
         v
4. Stage Changes (git add)
         |
         v
5. Commit Changes (git commit)
         |
         v
6. Push to Remote (git push)
         |
         v
7. Create Pull Request
         |
         v
8. Review and Merge
```

---

## Branching Strategies

### Git Flow

```
      main        develop       feature       release      hotfix
        |            |             |             |            |
        +----------->|             |             |            |
        |            +------------>|             |            |
        |            |             |             |            |
        |            |<------------+ (merge)     |            |
        |            |             |             |            |
        |            +-------------------------->|            |
        |            |             |             |            |
        |<---------------------------------------+ (release)  |
        |            |<--------------------------+            |
        |            |             |             |            |
        +----------------------------------------------------->|
        |<-----------------------------------------------------+
        |            |<--------------------------------------------+
```

### Trunk-Based Development

```
      main (trunk)
        |
    +---+---+
    |       |
  short   short
  branch  branch
    |       |
    +---+---+
        |
      main
```

### GitHub Flow

```
      main
        |
        +---> feature branch
        |         |
        |      commits
        |         |
        |      Pull Request
        |         |
        |<--- (review & merge)
        |
      main
```

---

## SVN (Subversion)

### SVN Architecture

```
+-------------------+
|   SVN Server      |
|  +-------------+  |
|  | Repository  |  |
|  +------+------+  |
+---------+---------+
          |
    +-----+-----+
    |           |
+---+---+   +---+---+
| WC 1  |   | WC 2  |
+-------+   +-------+
```

### SVN vs Git

| Feature | SVN | Git |
|---------|-----|-----|
| **Type** | Centralized | Distributed |
| **Branches** | Directories | References |
| **Speed** | Slower | Faster |
| **Offline** | Limited | Full |
| **Learning** | Easier | Harder |
| **Storage** | Deltas | Snapshots |

### Common SVN Commands

| Command | Purpose |
|---------|---------|
| `svn checkout` | Get working copy |
| `svn update` | Sync with server |
| `svn add` | Add new files |
| `svn commit` | Send changes to server |
| `svn log` | View history |
| `svn diff` | View changes |

---

## Version Numbering

### Semantic Versioning (SemVer)

```
    MAJOR.MINOR.PATCH
       |     |     |
       |     |     +-- Bug fixes (backward compatible)
       |     +-------- New features (backward compatible)
       +-------------- Breaking changes

    Example: 2.1.3
    - Major version 2
    - Minor version 1
    - Patch version 3
```

### Version Examples

| Version | Meaning |
|---------|---------|
| 1.0.0 | First stable release |
| 1.1.0 | New feature added |
| 1.1.1 | Bug fix |
| 2.0.0 | Breaking changes |
| 2.0.0-alpha | Pre-release |
| 2.0.0-beta.1 | Beta release |

---

## Merging and Conflicts

### Merge Types

```
Fast-Forward Merge:
main:    A---B
              \
feature:       C---D

After merge:
main:    A---B---C---D


Three-Way Merge:
main:    A---B---E
              \   \
feature:       C---D

After merge:
main:    A---B---E---M (merge commit)
              \     /
feature:       C---D
```

### Conflict Resolution

```
File with conflict:
<<<<<<< HEAD
current code in main
=======
incoming code from feature
>>>>>>> feature

Resolution:
1. Edit file to resolve
2. Remove conflict markers
3. Stage resolved file
4. Complete merge
```

---

## Best Practices

### Commit Guidelines

| Practice | Description |
|----------|-------------|
| **Atomic Commits** | One logical change per commit |
| **Clear Messages** | Descriptive commit messages |
| **Frequent Commits** | Commit often, push regularly |
| **Review Before Commit** | Check changes before committing |
| **No Broken Code** | Don't commit code that doesn't compile |

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>

Example:
fix(auth): resolve login timeout issue

The login session was timing out after 5 minutes
due to incorrect cookie expiration setting.

Fixes #123
```

### Branch Naming

| Pattern | Example |
|---------|---------|
| `feature/<name>` | feature/user-registration |
| `bugfix/<name>` | bugfix/login-error |
| `hotfix/<name>` | hotfix/security-patch |
| `release/<version>` | release/v2.0 |

---

## Version Control Tools

| Tool | Type | Platform | License |
|------|------|----------|---------|
| **Git** | Distributed | Cross-platform | Open Source |
| **SVN** | Centralized | Cross-platform | Open Source |
| **Mercurial** | Distributed | Cross-platform | Open Source |
| **Perforce** | Centralized | Cross-platform | Commercial |
| **TFS/Azure DevOps** | Centralized | Windows/.NET | Commercial |

### Git Hosting Services

| Service | Features |
|---------|----------|
| **GitHub** | Issues, PRs, Actions, Pages |
| **GitLab** | CI/CD, Registry, Wiki |
| **Bitbucket** | Jira integration, Pipelines |
| **Azure Repos** | Azure DevOps integration |

---

## Exam Tips

1. **Know VCS Types**: Local, Centralized, Distributed
2. **Git vs SVN**: Key differences
3. **Git Commands**: Basic operations
4. **Branching**: Understand concepts and strategies
5. **Merging**: Types and conflict resolution
6. **Version Numbering**: Semantic versioning
7. **Benefits**: Why version control is important

---

## Summary

- Version control tracks changes to files over time
- Three types: Local, Centralized (SVN), Distributed (Git)
- Git is the most popular modern VCS
- Key concepts: Repository, Commit, Branch, Merge, Tag
- Branching enables parallel development
- Semantic versioning: MAJOR.MINOR.PATCH
- Best practices: Atomic commits, clear messages, frequent commits
- Version control is essential for collaboration and history

---

## Key Terms

| Term | Definition |
|------|------------|
| **Repository** | Database storing files and history |
| **Commit** | Snapshot of changes |
| **Branch** | Parallel line of development |
| **Merge** | Combining branches |
| **Tag** | Named reference to commit |
| **Clone** | Copy of repository |
| **Pull** | Download changes from remote |
| **Push** | Upload changes to remote |
| **Conflict** | Incompatible changes requiring resolution |
